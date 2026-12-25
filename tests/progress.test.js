import test from 'node:test'
import assert from 'node:assert/strict'
import { progressStorageKey, normalizeProgress, readStudentProgress, saveStudentProgress } from '../src/progress.js'

function memoryStorage() {
  const values = new Map()
  return {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value)
  }
}

test('progress is isolated by student', () => {
  const storage = memoryStorage()
  saveStudentProgress(storage, 'student-a', { answered: 5, correct: 4 })
  saveStudentProgress(storage, 'student-b', { answered: 2, correct: 1 })
  assert.deepEqual(readStudentProgress(storage, 'student-a'), { answered: 5, correct: 4 })
  assert.deepEqual(readStudentProgress(storage, 'student-b'), { answered: 2, correct: 1 })
  assert.notEqual(progressStorageKey('student-a'), progressStorageKey('student-b'))
})

test('progress values are normalized and internally consistent', () => {
  assert.deepEqual(normalizeProgress({ answered: -2, correct: 8 }), { answered: 0, correct: 0 })
  assert.deepEqual(normalizeProgress({ answered: 3.8, correct: 9 }), { answered: 3, correct: 3 })
})

test('invalid or missing local data safely starts at zero', () => {
  const storage = { getItem: () => '{invalid', setItem: () => {} }
  assert.deepEqual(readStudentProgress(storage, 'student-a'), { answered: 0, correct: 0 })
})

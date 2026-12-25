import test from 'node:test'
import assert from 'node:assert/strict'
import { practiceUnits } from '../src/practice.js'

test('paket latihan bilangan bulat kelas VII memiliki lima soal bertingkat', () => {
  const unit = practiceUnits.find(x => x.id === 'kelas-vii-bilangan-bulat')
  assert.ok(unit)
  assert.equal(unit.grade, 'VII')
  assert.equal(unit.questions.length, 5)
  assert.deepEqual(unit.questions.map(x => x.level), ['Dasar','Dasar','Menengah','Menengah','Tantangan'])
})

test('setiap soal memiliki empat pilihan, satu kunci yang tersedia, dan pembahasan', () => {
  for (const unit of practiceUnits) for (const question of unit.questions) {
    assert.equal(question.options.length, 4)
    assert.ok(question.options.includes(question.answer))
    assert.ok(question.explanation.length > 30)
  }
})

export function progressStorageKey(studentId) {
  if (typeof studentId !== 'string' || !studentId.trim()) {
    throw new TypeError('Identitas siswa tidak valid.')
  }
  return 'mmid_progress_' + studentId
}

export function normalizeProgress(value) {
  const answered = Math.max(0, Math.floor(Number(value?.answered) || 0))
  const correct = Math.min(answered, Math.max(0, Math.floor(Number(value?.correct) || 0)))
  return { answered, correct }
}

export function readStudentProgress(storage, studentId) {
  try {
    const raw = storage.getItem(progressStorageKey(studentId))
    return normalizeProgress(raw ? JSON.parse(raw) : null)
  } catch {
    return { answered: 0, correct: 0 }
  }
}

export function saveStudentProgress(storage, studentId, progress) {
  const normalized = normalizeProgress(progress)
  storage.setItem(progressStorageKey(studentId), JSON.stringify(normalized))
  return normalized
}

export function practiceQueueKey(studentId) {
  if (typeof studentId !== 'string' || !studentId.trim()) throw new TypeError('Identitas siswa tidak valid.')
  return 'mmid_practice_queue_' + studentId
}

export function readPracticeQueue(storage, studentId) {
  try {
    const value = JSON.parse(storage.getItem(practiceQueueKey(studentId)) || '[]')
    return Array.isArray(value) ? value.filter(item =>
      item && typeof item.id === 'string' && typeof item.soal_id === 'string' &&
      typeof item.jawaban === 'string' && typeof item.benar === 'boolean'
    ).slice(-500) : []
  } catch { return [] }
}

export function enqueuePracticeResult(storage, studentId, result) {
  const queue = readPracticeQueue(storage, studentId)
  if (queue.some(item => item.id === result.id)) return queue
  const next = [...queue, result].slice(-500)
  storage.setItem(practiceQueueKey(studentId), JSON.stringify(next))
  return next
}

export function removeSyncedPracticeResults(storage, studentId, ids) {
  const synced = new Set(ids)
  const next = readPracticeQueue(storage, studentId).filter(item => !synced.has(item.id))
  storage.setItem(practiceQueueKey(studentId), JSON.stringify(next))
  return next
}

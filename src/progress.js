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

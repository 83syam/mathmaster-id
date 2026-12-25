const SESSION_KEY = 'mmid_verified_session'
const lessonKey = studentId => 'mmid_offline_lessons_' + studentId
export const MAX_OFFLINE_LESSONS = 25
export const MAX_OFFLINE_LESSONS_BYTES = 2 * 1024 * 1024

export function saveVerifiedSession(storage, student, license) {
  if (!student?.id || !license?.offline_berlaku_sampai || !license?.berlaku_sampai) return false
  storage.setItem(SESSION_KEY, JSON.stringify({
    student: { id: student.id, nama: student.nama, kelas: student.kelas },
    offlineUntil: license.offline_berlaku_sampai,
    licenseUntil: license.berlaku_sampai,
    verifiedAt: new Date().toISOString()
  }))
  return true
}

export function readOfflineSession(storage, now = Date.now()) {
  try {
    const value = JSON.parse(storage.getItem(SESSION_KEY) || 'null')
    if (!value?.student?.id || !['VII','VIII','IX','X','XI','XII'].includes(value.student.kelas)) return null
    const offlineUntil = Date.parse(value.offlineUntil)
    const licenseUntil = Date.parse(value.licenseUntil)
    if (!Number.isFinite(offlineUntil) || !Number.isFinite(licenseUntil) || now > offlineUntil || now > licenseUntil) return null
    return value.student
  } catch { return null }
}

export function saveOfflineLessons(storage, studentId, lessons) {
  if (!studentId || !Array.isArray(lessons) || lessons.length > MAX_OFFLINE_LESSONS) return false
  try {
    const serialized = JSON.stringify(lessons)
    // UTF-16 estimate keeps the check available in browsers and Node tests.
    if (serialized.length * 2 > MAX_OFFLINE_LESSONS_BYTES) return false
    storage.setItem(lessonKey(studentId), serialized)
    return true
  } catch { return false }
}

export function readOfflineLessons(storage, studentId) {
  try {
    const value = JSON.parse(storage.getItem(lessonKey(studentId)) || '[]')
    return Array.isArray(value) ? value.slice(0, MAX_OFFLINE_LESSONS) : []
  } catch { return [] }
}

export function removeOfflineLesson(storage, studentId, lessonId) {
  if (!studentId || !lessonId) return false
  const next = readOfflineLessons(storage, studentId).filter(lesson => lesson?.id !== lessonId)
  try {
    storage.setItem(lessonKey(studentId), JSON.stringify(next))
    return true
  } catch { return false }
}

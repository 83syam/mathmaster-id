import test from 'node:test'
import assert from 'node:assert/strict'
import { saveVerifiedSession, readOfflineSession, saveOfflineLessons, readOfflineLessons } from '../src/offline.js'

function storageMock() {
  const map = new Map()
  return { getItem: key => map.get(key) ?? null, setItem: (key,value) => map.set(key,value) }
}
test('offline session is available only until both license and seven-day verification expire', () => {
  const storage=storageMock(), now=Date.now()
  const student={id:'s1',nama:'Siswa',kelas:'VII'}
  const license={berlaku_sampai:new Date(now+30*86400000).toISOString(),offline_berlaku_sampai:new Date(now+7*86400000).toISOString()}
  assert.equal(saveVerifiedSession(storage,student,license),true)
  assert.deepEqual(readOfflineSession(storage,now+6*86400000),student)
  assert.equal(readOfflineSession(storage,now+8*86400000),null)
})
test('offline session rejects expired license and invalid class', () => {
  const storage=storageMock(),now=Date.now()
  saveVerifiedSession(storage,{id:'s1',nama:'Siswa',kelas:'VII'},{berlaku_sampai:new Date(now-1000).toISOString(),offline_berlaku_sampai:new Date(now+86400000).toISOString()})
  assert.equal(readOfflineSession(storage,now),null)
})
test('offline lesson packages are stored and restored per student', () => {
  const storage=storageMock(), lessons=[{id:'m1',judul:'Bilangan',kelas:'VII'}]
  assert.equal(saveOfflineLessons(storage,'s1',lessons),true)
  assert.deepEqual(readOfflineLessons(storage,'s1'),lessons)
  assert.deepEqual(readOfflineLessons(storage,'s2'),[])
})

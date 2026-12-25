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

test('paket latihan pecahan kelas VII berisi 10 soal bertingkat dengan kunci dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-pecahan')
  assert.ok(unit)
  assert.equal(unit.grade,'VII')
  assert.equal(unit.questions.length,10)
  assert.ok(unit.questions.some(q=>q.level==='Dasar'))
  assert.ok(unit.questions.some(q=>q.level==='Menengah'))
  assert.ok(unit.questions.some(q=>q.level==='Tantangan'))
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})

test('kunci paket pecahan sesuai hasil hitung independen', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-pecahan')
  const expected=['3/4','2/4','1/3','5/7','7/12','5/8','2/5','5/4','35%','Rp30.000']
  assert.deepEqual(unit.questions.map(q=>q.answer),expected)
  for(const q of unit.questions){
    assert.equal(new Set(q.options).size,4,'Pilihan jawaban harus berbeda')
  }
})

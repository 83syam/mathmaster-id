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

test('paket rasio kelas VII memiliki 10 soal, kunci valid, dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-rasio')
  assert.ok(unit)
  assert.equal(unit.grade,'VII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})
test('kunci jawaban rasio dihitung sesuai konsep perbandingan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-rasio')
  assert.deepEqual(unit.questions.map(q=>q.answer),['2 : 3','3 : 2','8 : 10','8 gelas','3 km','30 km/liter','Rp49.000','20 tahun','6 liter','5 hari'])
})

import { getPracticeUnitsForGrade, getDefaultPracticeUnit } from '../src/practice.js'

test('pemilihan unit latihan dibatasi ke kelas siswa', () => {
  assert.ok(getPracticeUnitsForGrade('VII').length >= 1)
  assert.equal(getPracticeUnitsForGrade('VIII').length,3)
  assert.equal(getDefaultPracticeUnit('VIII').id,'kelas-viii-spldv')
  assert.equal(getDefaultPracticeUnit('VII').grade,'VII')
})

test('paket PLSV dan PtLSV kelas VII memiliki 10 soal dan kunci teruji', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-plsv-ptlsv')
  assert.ok(unit)
  assert.equal(unit.grade,'VII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.answer),['8','7','11','7','6','x ≤ 7','x > 4','x > −5','5','14'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})


test('seluruh unit latihan memiliki identitas unik dan metadata lengkap', () => {
  const ids = practiceUnits.map(unit => unit.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const unit of practiceUnits) {
    assert.ok(unit.title.trim())
    assert.ok(unit.description.trim())
    assert.ok(['VII','VIII','IX','X','XI','XII'].includes(unit.grade))
  }
})

test('semua soal memiliki empat opsi unik dan tingkat kesulitan yang sah', () => {
  const validLevels = new Set(['Dasar','Menengah','Tantangan'])
  for (const unit of practiceUnits) {
    for (const question of unit.questions) {
      assert.equal(question.options.length, 4, unit.id)
      assert.equal(new Set(question.options).size, 4, unit.id + ': opsi ganda')
      assert.ok(validLevels.has(question.level), unit.id + ': tingkat tidak dikenal')
      assert.ok(question.question.trim())
      assert.ok(question.answer.trim())
      assert.ok(question.explanation.trim())
    }
  }
})

test('paket garis dan sudut kelas VII memiliki 10 soal bertingkat dengan kunci dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-garis-sudut')
  assert.ok(unit)
  assert.equal(unit.grade,'VII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['55°','52°','73°','50','68°','68°','80°','60°','125°','42°'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})

test('paket bangun datar kelas VII memiliki 10 soal bertingkat dan kunci benar', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-bangun-datar')
  assert.ok(unit)
  assert.equal(unit.grade,'VII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['70°','21 cm','40 cm²','44 cm','84 m²','90 cm²','60 cm²','40 cm²','90°','60 m'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})

test('paket pengukuran dan skala kelas VII memiliki 10 soal dengan kunci teruji', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-pengukuran-skala')
  assert.ok(unit)
  assert.equal(unit.grade,'VII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['3.600 m','2,45 m','4.250 g','200 menit','24.000 cm²','3.500 mL','1 km','1 : 200.000','510 cm','Karena luas memiliki dua dimensi yang masing-masing dikonversi 100'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})


test('paket pola bilangan dan bentuk aljabar kelas VII memiliki 10 soal bertingkat dengan kunci dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-pola-aljabar')
  assert.ok(unit)
  assert.equal(unit.grade,'VII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['17','162','25','27','16','8x − 2','2a + 12','6x − 12','6','5x + 4.000'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})


test('paket peluang dasar kelas VII memiliki 10 soal bertingkat dengan kunci dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-peluang-dasar')
  assert.ok(unit)
  assert.equal(unit.grade,'VII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['{angka, gambar}','6','1/2','1/3','0','5/8','45%','{(A,A), (A,G), (G,A), (G,G)}','1/2','Peluang 1/6 tidak menjamin angka 6 muncul tepat sekali dalam setiap enam lemparan'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})


test('paket penyajian dan analisis data kelas VII memiliki 10 soal bertingkat dengan kunci dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-vii-data')
  assert.ok(unit)
  assert.equal(unit.grade,'VII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['4','4','3 dan 5','4','7','5,5','25%','144°','Diagram garis','Sampel berpotensi bias dan tidak mewakili seluruh siswa'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})


test('katalog latihan kelas VII berisi sepuluh unit dan 95 soal tanpa bocor ke kelas lain', () => {
  const gradeSeven = getPracticeUnitsForGrade('VII')
  assert.equal(gradeSeven.length, 10)
  assert.equal(gradeSeven.reduce((sum, unit) => sum + unit.questions.length, 0), 95)
  assert.deepEqual(gradeSeven.map(unit => unit.id), [
    'kelas-vii-bilangan-bulat',
    'kelas-vii-pecahan',
    'kelas-vii-rasio',
    'kelas-vii-plsv-ptlsv',
    'kelas-vii-garis-sudut',
    'kelas-vii-bangun-datar',
    'kelas-vii-pengukuran-skala',
    'kelas-vii-pola-aljabar',
    'kelas-vii-peluang-dasar',
    'kelas-vii-data'
  ])
  assert.ok(gradeSeven.every(unit => unit.grade === 'VII'))
  assert.deepEqual(getPracticeUnitsForGrade('VIII').map(unit => unit.id), ['kelas-viii-spldv','kelas-viii-pythagoras','kelas-viii-relasi-fungsi'])
  for (const grade of ['IX','XI','XII']) {
    assert.equal(getPracticeUnitsForGrade(grade).length, 0)
  }
  assert.deepEqual(getPracticeUnitsForGrade('X').map(unit => unit.id), ['kelas-x-spltv','kelas-x-sptldv','kelas-x-trigonometri'])
})

test('paket SPLDV kelas VIII memiliki 10 soal bertingkat dengan kunci dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-viii-spldv')
  assert.ok(unit)
  assert.equal(unit.grade,'VIII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['(6, 4)','3','2x + 3y = 12','4','2','Rp3.500','8','Rp9.000','13,5','Tak terhingga banyak solusi'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})

test('latihan kelas VIII menampilkan seluruh unit kelas VIII yang tersedia', () => {
  assert.deepEqual(getPracticeUnitsForGrade('VIII').map(unit=>unit.id),['kelas-viii-spldv','kelas-viii-pythagoras','kelas-viii-relasi-fungsi'])
  assert.equal(getDefaultPracticeUnit('VIII').id,'kelas-viii-spldv')
  assert.equal(getPracticeUnitsForGrade('IX').length,0)
})

test('paket Pythagoras kelas VIII memiliki 10 soal bertingkat dan kunci teruji', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-viii-pythagoras')
  assert.ok(unit)
  assert.equal(unit.grade,'VIII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['Hipotenusa atau sisi miring','5 cm','12 cm','(6, 8, 10)','15 cm','8 m','25 km','10√2 cm','Tidak, karena 5² + 6² ≠ 8²','26 cm'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})

test('katalog latihan kelas VIII berisi tiga unit tanpa bocor ke kelas lain', () => {
  assert.deepEqual(getPracticeUnitsForGrade('VIII').map(unit=>unit.id),['kelas-viii-spldv','kelas-viii-pythagoras','kelas-viii-relasi-fungsi'])
  assert.equal(getDefaultPracticeUnit('VIII').id,'kelas-viii-spldv')
  assert.equal(getPracticeUnitsForGrade('IX').length,0)
})

test('paket relasi fungsi kelas VIII memiliki 10 soal dan jawaban tervalidasi', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-viii-relasi-fungsi')
  assert.ok(unit)
  assert.equal(unit.grade,'VIII')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['Setiap anggota domain memiliki tepat satu pasangan di kodomain','11','{1, 2, 3}','{2, 4, 6}','2','−3','4','y = 3.000x + 5.000','y = 2x + 4','Input 1 memiliki dua output berbeda'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})

test('katalog kelas VIII menampilkan tiga unit latihan yang sesuai kelas', () => {
  assert.deepEqual(getPracticeUnitsForGrade('VIII').map(unit=>unit.id),['kelas-viii-spldv','kelas-viii-pythagoras','kelas-viii-relasi-fungsi'])
  assert.equal(getDefaultPracticeUnit('VIII').id,'kelas-viii-spldv')
})


test('paket SPLTV kelas X memiliki 10 soal bertingkat dengan kunci dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-x-spltv')
  assert.ok(unit)
  assert.equal(unit.grade,'X')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),['(3, 1, 2)','x + y + z = 6; 2x − y + z = 3; x + 3y − 2z = 1','(5, 2, 3)','6','Rp6.000','4','(1, 2, 3)','Tak terhingga banyak solusi','Tidak ada solusi','12 tahun'])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})


test('paket SPtLDV kelas X memiliki 10 soal bertingkat dengan kunci dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-x-sptldv')
  assert.ok(unit)
  assert.equal(unit.grade,'X')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),[
    'Kuadran I, di bawah atau pada garis x + y = 6',
    'Ya, karena 2 + 2(1) = 4 ≤ 6',
    '2x + y = 8',
    '(8, 0) dan (0, 4)',
    'Berada di kanan garis x=2, di atas garis y=1, dan di bawah garis x+y=6',
    '(4, 2)',
    'Memenuhi, karena 2(3)+2=8 ≤ 9',
    'Di kuadran I dan pada atau di atas garis y=x−2',
    '(4, 4)',
    '(4, 2)'
  ])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})


test('paket trigonometri kelas X memiliki 10 soal bertingkat dengan kunci dan pembahasan', () => {
  const unit=practiceUnits.find(x=>x.id==='kelas-x-trigonometri')
  assert.ok(unit)
  assert.equal(unit.grade,'X')
  assert.equal(unit.questions.length,10)
  assert.deepEqual(unit.questions.map(q=>q.level),['Dasar','Dasar','Dasar','Menengah','Menengah','Menengah','Menengah','Tantangan','Tantangan','Tantangan'])
  assert.deepEqual(unit.questions.map(q=>q.answer),[
    'sisi depan / sisi miring','1/2','1/2','1','3/5','12/13','3/5','5√3 m','6 m','8√3 m'
  ])
  for(const q of unit.questions){
    assert.equal(q.options.length,4)
    assert.equal(new Set(q.options).size,4)
    assert.ok(q.options.includes(q.answer))
    assert.ok(q.explanation.length>30)
  }
})

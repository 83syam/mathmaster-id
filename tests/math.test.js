import test from 'node:test'
import assert from 'node:assert/strict'
import { evaluateMath } from '../src/math.js'

test('menghormati prioritas perkalian dan tanda kurung', () => {
  assert.equal(evaluateMath('18 - 2 * 3'), 12)
  assert.equal(evaluateMath('(12 + 8) / 4'), 5)
})
test('mendukung bilangan negatif dan unary sign', () => {
  assert.equal(evaluateMath('-4 * (-3)'), 12)
  assert.equal(evaluateMath('2 * -3 + +8'), 2)
})
test('mendukung desimal dan sisa bagi', () => {
  assert.equal(evaluateMath('1.5 + 0.25'), 1.75)
  assert.equal(evaluateMath('17 % 5'), 2)
})
test('menolak pembagian atau modulo dengan nol', () => {
  assert.throws(() => evaluateMath('4 / 0'), /dibagi nol/)
  assert.throws(() => evaluateMath('4 % 0'), /dibagi nol/)
})
test('menolak ekspresi tidak lengkap dan karakter berbahaya', () => {
  assert.throws(() => evaluateMath(''), /Masukkan/)
  assert.throws(() => evaluateMath('(2 + 3'), /Kurung/)
  assert.throws(() => evaluateMath('2 ** 3'), /Karakter/)
  assert.throws(() => evaluateMath('alert(1)'), /Karakter/)
})

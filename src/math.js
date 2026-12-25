export function evaluateMath(expression) {
  if (typeof expression !== 'string') throw new Error('Masukkan perhitungan')
  const source = expression.replace(/\s+/g, '')
  if (!source) throw new Error('Masukkan perhitungan')
  const tokens = source.match(/\d+(?:\.\d+)?|[()+*/%\-]/g) || []
  if (tokens.join('') !== source) throw new Error('Karakter tidak diizinkan')

  let index = 0
  const primary = () => {
    const token = tokens[index++]
    if (token === '(') {
      const value = add()
      if (tokens[index++] !== ')') throw new Error('Kurung belum lengkap')
      return value
    }
    if (token === '-') return -primary()
    if (token === '+') return primary()
    if (token === undefined || !/^\d/.test(token)) throw new Error('Angka tidak valid')
    return Number(token)
  }
  const term = () => {
    let value = primary()
    while (tokens[index] === '*' || tokens[index] === '/' || tokens[index] === '%') {
      const operator = tokens[index++]
      const next = primary()
      if ((operator === '/' || operator === '%') && next === 0) throw new Error('Tidak boleh dibagi nol')
      value = operator === '*' ? value * next : operator === '/' ? value / next : value % next
    }
    return value
  }
  const add = () => {
    let value = term()
    while (tokens[index] === '+' || tokens[index] === '-') {
      const operator = tokens[index++]
      const next = term()
      value = operator === '+' ? value + next : value - next
    }
    return value
  }

  const result = add()
  if (index !== tokens.length || !Number.isFinite(result)) throw new Error('Perhitungan tidak valid')
  return result
}

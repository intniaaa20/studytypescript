import { describe, it, expect } from 'vitest'
import { sum } from './math'

describe('sum', () => {
  it('menjumlahkan dua angka dengan benar', () => {
    expect(sum(2, 3)).toBe(5)
  })
})
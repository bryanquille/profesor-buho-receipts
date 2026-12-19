import { describe, expect, it } from 'vitest'
import { calculateItemSubtotal, roundToTwoDecimals, sumItemSubtotals } from './calculations'

describe('roundToTwoDecimals', () => {
  it('rounds values to at most two decimals', () => {
    expect(roundToTwoDecimals(1.234)).toBe(1.23)
    expect(roundToTwoDecimals(10.999)).toBe(11)
    expect(roundToTwoDecimals(0.1 + 0.2)).toBe(0.3)
  })
})

describe('calculateItemSubtotal', () => {
  it('multiplies decimal hours by the price per hour', () => {
    expect(calculateItemSubtotal('02:30', 10)).toBe(25)
  })

  it('parses string prices and rounds to two decimals', () => {
    expect(calculateItemSubtotal('01:20', '10')).toBe(13.33)
    expect(calculateItemSubtotal('01:00', 9.999)).toBe(10)
  })

  it('returns null when hours or price are missing, invalid, or non-positive', () => {
    expect(calculateItemSubtotal('', 10)).toBeNull()
    expect(calculateItemSubtotal('abc', 10)).toBeNull()
    expect(calculateItemSubtotal('02:00', 0)).toBeNull()
    expect(calculateItemSubtotal('02:00', -5)).toBeNull()
    expect(calculateItemSubtotal('02:00', undefined)).toBeNull()
    expect(calculateItemSubtotal('02:00', 'abc')).toBeNull()
  })
})

describe('sumItemSubtotals', () => {
  it('sums numeric and string subtotals without floating point drift', () => {
    expect(sumItemSubtotals([{ subtotal: 10.1 }, { subtotal: '0.2' }])).toBe(10.3)
  })

  it('treats invalid or missing subtotals as zero', () => {
    expect(sumItemSubtotals([{ subtotal: 10 }, {}, { subtotal: 'abc' }])).toBe(10)
    expect(sumItemSubtotals([])).toBe(0)
  })
})

import { describe, expect, it } from 'vitest'
import { convertTimeToHours, getCurrentDate } from './utils'

describe('convertTimeToHours', () => {
  it('converts an HH:mm duration to decimal hours', () => {
    expect(convertTimeToHours('02:00')).toBe(2)
    expect(convertTimeToHours('02:30')).toBe(2.5)
    expect(convertTimeToHours('00:20')).toBeCloseTo(1 / 3)
  })

  it('returns NaN when the duration is incomplete or invalid', () => {
    expect(convertTimeToHours('')).toBeNaN()
    expect(convertTimeToHours('02')).toBeNaN()
    expect(convertTimeToHours('abc')).toBeNaN()
  })
})

describe('getCurrentDate', () => {
  it('returns a non-empty date with an uppercase initial', () => {
    const date = getCurrentDate()
    expect(date.length).toBeGreaterThan(0)
    expect(date[0]).toBe(date[0].toUpperCase())
  })
})

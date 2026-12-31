import { expect, test } from 'vitest'
import {
  formatAmount,
  formatDate,
  formatMonth,
  getCurrentMonth,
  getVisiblePages,
  parseAmount,
} from './format.ts'

test('formats and reads amounts in cents', () => {
  expect(formatAmount(0)).toBe('0,00')
  expect(formatAmount(123456)).toBe('1.234,56')
  expect(parseAmount('1.234,56')).toBe(123456)
  expect(parseAmount('')).toBe(0)
})

test('formats days and months without time zone shifts', () => {
  expect(formatDate('2025-11-01')).toBe('01/11/25')
  expect(formatMonth('2025-11')).toBe('Novembro / 2025')
  expect(formatMonth('2026-03')).toBe('Março / 2026')
  expect(getCurrentMonth(new Date(2026, 0, 31, 23, 59))).toBe('2026-01')
})

test.each([
  [1, 1, [1]],
  [1, 3, [1, 2, 3]],
  [1, 9, [1, 2, 3, 4, 5]],
  [5, 9, [3, 4, 5, 6, 7]],
  [9, 9, [5, 6, 7, 8, 9]],
])('shows the pages around page %i of %i', (page, pageCount, expected) => {
  expect(getVisiblePages(page, pageCount)).toEqual(expected)
})

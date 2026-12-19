import { describe, expect, it } from 'vitest'
import { createReceiptDefaultValues, ReceiptSchema } from './schemas'

const validReceipt = {
  customerName: 'Juan Pérez',
  studentName: 'Junior Pérez',
  teacherName: 'Ana López',
  subjectOrService: 'Matemáticas',
  modality: 'online' as const,
  pricePerHour: 10,
  items: [
    {
      independantModality: 'online' as const,
      dateOfClasses: '2026-01-15',
      hoursOfClasses: '02:00',
      subtotal: 20,
    },
  ],
  notesOrObservations: 'Revisión de ejercicios.',
  modifyTotalToPay: false,
  totalToPay: 20,
}

describe('createReceiptDefaultValues', () => {
  it('includes all boolean toggles disabled and returns fresh objects', () => {
    const first = createReceiptDefaultValues()
    const second = createReceiptDefaultValues()

    expect(first.independantSubjectOrService).toBe(false)
    expect(first.independantModality).toBe(false)
    expect(first.independantPricePerHour).toBe(false)
    expect(first.modifyTotalToPay).toBe(false)
    expect(first.pricePerHour).toBe('')
    expect(first).not.toBe(second)
    expect(first.items).not.toBe(second.items)
  })
})

describe('ReceiptSchema', () => {
  it('accepts a complete valid receipt', () => {
    expect(ReceiptSchema.safeParse(validReceipt).success).toBe(true)
  })

  it('accepts a receipt with only the required fields', () => {
    const minimalReceipt = {
      customerName: 'Juan Pérez',
      teacherName: 'Ana López',
      modality: 'online' as const,
      items: [
        {
          independantModality: 'in-person' as const,
          dateOfClasses: '2026-01-15',
          hoursOfClasses: '01:30',
          subtotal: 15,
        },
      ],
    }

    expect(ReceiptSchema.safeParse(minimalReceipt).success).toBe(true)
  })

  it('accepts an empty pricePerHour when no global price is set', () => {
    expect(ReceiptSchema.safeParse({ ...validReceipt, pricePerHour: '' }).success).toBe(true)
  })

  it('rejects missing or too-short customer and teacher names', () => {
    expect(ReceiptSchema.safeParse({ ...validReceipt, customerName: '' }).success).toBe(false)
    expect(ReceiptSchema.safeParse({ ...validReceipt, customerName: 'J' }).success).toBe(false)
    expect(ReceiptSchema.safeParse({ ...validReceipt, teacherName: '' }).success).toBe(false)
    expect(ReceiptSchema.safeParse({ ...validReceipt, teacherName: 'A' }).success).toBe(false)
  })

  it('rejects invalid or missing modalities', () => {
    expect(ReceiptSchema.safeParse({ ...validReceipt, modality: 'remote' }).success).toBe(false)
    expect(ReceiptSchema.safeParse({
      ...validReceipt,
      items: [{ ...validReceipt.items[0], independantModality: 'remote' }],
    }).success).toBe(false)
  })

  it('rejects invalid hours formats and missing dates', () => {
    const withItem = (overrides: Record<string, unknown>) => ({
      ...validReceipt,
      items: [{ ...validReceipt.items[0], ...overrides }],
    })

    expect(ReceiptSchema.safeParse(withItem({ hoursOfClasses: '02:60' })).success).toBe(false)
    expect(ReceiptSchema.safeParse(withItem({ hoursOfClasses: '24:00' })).success).toBe(false)
    expect(ReceiptSchema.safeParse(withItem({ hoursOfClasses: '2h' })).success).toBe(false)
    expect(ReceiptSchema.safeParse(withItem({ dateOfClasses: '' })).success).toBe(false)
  })

  it('rejects a receipt without items', () => {
    expect(ReceiptSchema.safeParse({ ...validReceipt, items: [] }).success).toBe(false)
  })

  it('rejects non-positive subtotal or total values', () => {
    expect(ReceiptSchema.safeParse({
      ...validReceipt,
      items: [{ ...validReceipt.items[0], subtotal: 0 }],
    }).success).toBe(false)
    expect(ReceiptSchema.safeParse({ ...validReceipt, totalToPay: -1 }).success).toBe(false)
  })
})

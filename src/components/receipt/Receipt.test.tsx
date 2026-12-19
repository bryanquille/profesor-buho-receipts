// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { domToPng } from 'modern-screenshot'
import Receipt from './Receipt'

vi.mock('modern-screenshot', () => ({
  domToPng: vi.fn(),
}))

beforeAll(() => {
  if (!document.fonts) {
    Object.defineProperty(document, 'fonts', {
      configurable: true,
      value: { ready: Promise.resolve() },
    })
  }
})

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

const fillRequiredFields = (name: string, price: string) => {
  fireEvent.change(screen.getByLabelText('Nombre del cliente'), { target: { value: name } })
  fireEvent.change(screen.getByLabelText('Nombre del Profesor'), { target: { value: 'Ana López' } })
  fireEvent.change(screen.getByLabelText('Materia/Servicio'), { target: { value: 'Matemáticas' } })
  fireEvent.change(screen.getByLabelText('Precio por hora'), { target: { value: price } })
  fireEvent.change(screen.getByLabelText('Fecha'), { target: { value: '2026-01-15' } })
  fireEvent.change(screen.getByLabelText('Tiempo'), { target: { value: '02:00' } })
}

describe('Receipt reset flow', () => {
  it('resets all fields, toggles and dynamic rows when clicking Reset', async () => {
    render(<Receipt />)

    fillRequiredFields('Juan Pérez', '10')

    await waitFor(() => {
      expect((screen.getByLabelText('Subtotal') as HTMLInputElement).value).toBe('20.00')
    })

    fireEvent.click(screen.getByLabelText('¿Materia/Servicio independiente?'))
    fireEvent.click(screen.getByLabelText('¿Modalidad independiente?'))
    fireEvent.click(screen.getByLabelText('¿Precio por hora independiente?'))
    fireEvent.change(document.getElementById('independantSubjectOrService-0')!, { target: { value: 'Física' } })
    fireEvent.change(document.getElementById('independantPricePerHour-0')!, { target: { value: '15' } })
    fireEvent.click(screen.getByRole('button', { name: /Añadir nueva entrada/i }))
    fireEvent.click(screen.getByLabelText('Modificar Total a Pagar'))

    expect(screen.getAllByLabelText('Fecha')).toHaveLength(2)

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))

    await waitFor(() => {
      expect((screen.getByLabelText('Nombre del cliente') as HTMLInputElement).value).toBe('')
    })

    expect((screen.getByLabelText('Nombre del Profesor') as HTMLInputElement).value).toBe('')
    expect((screen.getByLabelText('Materia/Servicio') as HTMLInputElement).value).toBe('')
    expect((screen.getByLabelText('Precio por hora') as HTMLInputElement).value).toBe('')
    expect((screen.getByLabelText('¿Materia/Servicio independiente?') as HTMLInputElement).checked).toBe(false)
    expect((screen.getByLabelText('¿Modalidad independiente?') as HTMLInputElement).checked).toBe(false)
    expect((screen.getByLabelText('¿Precio por hora independiente?') as HTMLInputElement).checked).toBe(false)
    expect((screen.getByLabelText('Modificar Total a Pagar') as HTMLInputElement).checked).toBe(false)
    expect(screen.getAllByLabelText('Fecha')).toHaveLength(1)
    expect((screen.getByLabelText('Fecha') as HTMLInputElement).value).toBe('')
    expect((screen.getByLabelText('Tiempo') as HTMLInputElement).value).toBe('')
    expect((screen.getByLabelText('Subtotal') as HTMLInputElement).value).toBe('0')
    expect((screen.getByLabelText('Total a Pagar') as HTMLInputElement).value).toBe('0')
  })

  it('allows generating a new receipt after resetting a previous one', async () => {
    const mockedDomToPng = vi.mocked(domToPng)
    mockedDomToPng
      .mockResolvedValueOnce('data:image/png;base64,first')
      .mockResolvedValueOnce('data:image/png;base64,second')

    render(<Receipt />)

    fillRequiredFields('Juan Pérez', '10')
    await waitFor(() => {
      expect((screen.getByLabelText('Total a Pagar') as HTMLInputElement).value).toBe('20')
    })

    fireEvent.click(screen.getByRole('button', { name: 'Generar' }))
    const firstImage = await screen.findByRole('img', { name: 'Vista previa del recibo' })
    expect(firstImage.getAttribute('src')).toBe('data:image/png;base64,first')

    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))

    fillRequiredFields('María Gómez', '25')
    await waitFor(() => {
      expect((screen.getByLabelText('Total a Pagar') as HTMLInputElement).value).toBe('50')
    })

    fireEvent.click(screen.getByRole('button', { name: 'Generar' }))
    const secondImage = await screen.findByRole('img', { name: 'Vista previa del recibo' })
    expect(secondImage.getAttribute('src')).toBe('data:image/png;base64,second')
    expect(mockedDomToPng).toHaveBeenCalledTimes(2)
  })
})

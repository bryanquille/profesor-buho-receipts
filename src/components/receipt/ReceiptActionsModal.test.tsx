// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import ReceiptActionsModal from './ReceiptActionsModal'

afterEach(cleanup)

const renderModal = (overrides: Partial<Parameters<typeof ReceiptActionsModal>[0]> = {}) => {
  const onClose = vi.fn()
  const props = {
    isOpen: true,
    isLoading: false,
    errorMessage: null,
    onClose,
    image: null,
    ...overrides,
  }
  const result = render(<ReceiptActionsModal {...props} />)
  return { ...result, onClose }
}

describe('ReceiptActionsModal', () => {
  it('renders nothing when closed', () => {
    const { container } = renderModal({ isOpen: false })
    expect(container.innerHTML).toBe('')
  })

  it('shows the loader and a close button while loading', () => {
    const { onClose } = renderModal({ isLoading: true })

    expect(screen.getByText('Generando Recibo...')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('shows an inline error with a close action instead of getting stuck', () => {
    const { onClose } = renderModal({ errorMessage: 'No se pudo generar la imagen.' })

    expect(screen.getByRole('alert').textContent).toBe('No se pudo generar la imagen.')
    expect(screen.queryByRole('img')).toBeNull()

    const closeButtons = screen.getAllByRole('button', { name: 'Cerrar' })
    expect(closeButtons.length).toBeGreaterThanOrEqual(1)
    fireEvent.click(closeButtons[closeButtons.length - 1])
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('shows the preview image and download/share actions', () => {
    renderModal({ image: 'data:image/png;base64,abc' })

    expect(screen.getByRole('img', { name: 'Vista previa del recibo' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Descargar' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Compartir' })).toBeTruthy()
  })

  it('triggers the browser download when clicking Descargar', () => {
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => { })
    renderModal({ image: 'data:image/png;base64,abc' })

    fireEvent.click(screen.getByRole('button', { name: 'Descargar' }))
    expect(clickSpy).toHaveBeenCalledTimes(1)
    expect(document.querySelector('a')).toBeNull()
    clickSpy.mockRestore()
  })

  it('closes with Escape and with a backdrop click, but not when clicking inside', () => {
    const { onClose } = renderModal({ image: 'data:image/png;base64,abc' })

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('dialog'))
    expect(onClose).toHaveBeenCalledTimes(2)

    fireEvent.click(screen.getByText('Vista previa y acciones'))
    expect(onClose).toHaveBeenCalledTimes(2)
  })
})

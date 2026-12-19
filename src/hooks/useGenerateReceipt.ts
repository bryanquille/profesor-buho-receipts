import { domToPng } from "modern-screenshot"
import { useRef, useState } from "react"

export const useGenerateReceipt = () => {
  const [isModalReceiptOpen, setIsModalReceiptOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [receiptImage, setReceiptImage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const previewRef = useRef<HTMLElement | null>(null)
  const generationIdRef = useRef(0)

  const handleGenerate = async () => {
    if (!previewRef.current) return
    const generationId = ++generationIdRef.current
    setIsModalReceiptOpen(true)
    setIsLoading(true)
    setErrorMessage(null)
    setReceiptImage(null)

    try {
      await document.fonts.ready
      const dataUrl = await domToPng(previewRef.current, {
        scale: 2,
      });

      if (generationId !== generationIdRef.current) return
      setReceiptImage(dataUrl)
    } catch (error) {
      if (generationId !== generationIdRef.current) return
      console.error("Error generando el recibo en este navegador:", error)
      setErrorMessage("Hubo un problema al generar la imagen. Por favor, intenta usar otro navegador si el error persiste.")
    } finally {
      if (generationId === generationIdRef.current) {
        setIsLoading(false)
      }
    }
  }

  const onClose = () => {
    generationIdRef.current += 1
    setIsModalReceiptOpen(false)
    setIsLoading(false)
    setErrorMessage(null)
  }

  const clearReceipt = () => {
    generationIdRef.current += 1
    setIsModalReceiptOpen(false)
    setIsLoading(false)
    setReceiptImage(null)
    setErrorMessage(null)
  }

  return {
    isModalReceiptOpen,
    isLoading,
    receiptImage,
    errorMessage,
    previewRef,
    handleGenerate,
    onClose,
    clearReceipt,
  }
}

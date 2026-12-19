import { useFormContext, useWatch } from "react-hook-form"
import type { ReceiptData } from "../lib/schemas"
import { sumItemSubtotals } from "../lib/calculations"
import { useEffect } from "react"

export const useModifyTotal = () => {
  const {
    control,
    setValue,
  } = useFormContext<ReceiptData>()

  const isModifyTotalToPay = useWatch({
    control,
    name: "modifyTotalToPay"
  })

  const items = useWatch({
    control,
    name: "items"
  })

  useEffect(() => {
    if (isModifyTotalToPay) return
    const totalFromItems = sumItemSubtotals(items ?? [])
    setValue('totalToPay', totalFromItems)
  }, [isModifyTotalToPay, items, setValue])

  return {
    isModifyTotalToPay,
  }
}

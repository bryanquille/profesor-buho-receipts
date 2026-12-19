import { forwardRef } from "react"
import ReceiptContent from "./ReceiptContent"

const LightReceipt = forwardRef<HTMLElement>(
  (_props, ref) => {
    return <ReceiptContent ref={ref} isTextLightTheme={true} />
  })

LightReceipt.displayName = "LightReceipt"
export default LightReceipt

import { convertTimeToHours } from "./utils"

export const roundToTwoDecimals = (value: number) => Number(value.toFixed(2))

export const calculateItemSubtotal = (
  hoursOfClasses: string,
  pricePerHour: unknown
): number | null => {
  const hours = convertTimeToHours(hoursOfClasses)
  const price = Number(pricePerHour)

  if (!Number.isFinite(hours) || hours <= 0 || !Number.isFinite(price) || price <= 0) {
    return null
  }

  return roundToTwoDecimals(hours * price)
}

export const sumItemSubtotals = (
  items: ReadonlyArray<{ subtotal?: unknown }>
): number => {
  const total = items.reduce((acc, item) => {
    const subtotal = Number(item.subtotal)
    return acc + (Number.isFinite(subtotal) ? subtotal : 0)
  }, 0)

  return roundToTwoDecimals(total)
}

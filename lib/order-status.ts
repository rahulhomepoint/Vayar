export const orderStatuses = {
  new: "New",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
} as const

export type OrderStatus = keyof typeof orderStatuses

export const isOrderStatus = (value: string): value is OrderStatus => Object.hasOwn(orderStatuses, value)

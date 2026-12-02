export const DELIVERY_FEE = 399;
export const FREE_DELIVERY_THRESHOLD = 3000;

export function getDeliveryFee(subtotal: number): number {
  const subtotalInCents = Math.round(subtotal * 100);

  if (subtotalInCents >= FREE_DELIVERY_THRESHOLD * 100) {
    return 0;
  }

  return DELIVERY_FEE;
}

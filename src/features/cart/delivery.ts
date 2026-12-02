export const DELIVERY_FEE = 3.99;
export const FREE_DELIVERY_THRESHOLD = 30.0;

export function getDeliveryFee(subtotal: number): number {
  const subtotalInCents = Math.round(subtotal * 100);

  if (subtotalInCents >= FREE_DELIVERY_THRESHOLD * 100) {
    return 0;
  }

  return DELIVERY_FEE;
}

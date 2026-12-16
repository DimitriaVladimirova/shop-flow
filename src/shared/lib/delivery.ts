import type { DeliveryMethod } from '../types/order';

export const DELIVERY_FEE = 399;
export const FREE_DELIVERY_THRESHOLD = 3000;
export const EXPRESS_FEE = 499;

export function getDeliveryFee(subtotal: number, method: DeliveryMethod = 'standard'): number {
  if (method === 'express') {
    return EXPRESS_FEE;
  }

  if (subtotal >= FREE_DELIVERY_THRESHOLD) {
    return 0;
  }

  return DELIVERY_FEE;
}

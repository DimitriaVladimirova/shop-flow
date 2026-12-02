import { describe, expect, it } from 'vitest';
import { getDeliveryFee } from './delivery';

describe('getDeliveryFee', () => {
  it('charges the fee when the subtotal is under the threshold', () => {
    expect(getDeliveryFee(20)).toBe(3.99);
  });

  it('charges the fee one cent under the threshold', () => {
    expect(getDeliveryFee(29.99)).toBe(3.99);
  });

  it('is free at exactly the threshold', () => {
    expect(getDeliveryFee(30.0)).toBe(0.0);
  });

  it('is free above the threshold', () => {
    expect(getDeliveryFee(30.01)).toBe(0.0);
  });

  it('is free when the total is €30.00 after floating-point rounding', () => {
    expect(getDeliveryFee(4.14 * 3 + 17.58)).toBe(0.0);
  });
});

import { describe, expect, it } from 'vitest';
import { getDeliveryFee } from './delivery';

describe('getDeliveryFee', () => {
  it('charges the fee when the subtotal is under the threshold', () => {
    expect(getDeliveryFee(2000)).toBe(399);
  });

  it('charges the fee one cent under the threshold', () => {
    expect(getDeliveryFee(2999)).toBe(399);
  });

  it('is free at exactly the threshold', () => {
    expect(getDeliveryFee(3000)).toBe(0.0);
  });

  it('is free above the threshold', () => {
    expect(getDeliveryFee(3001)).toBe(0.0);
  });

  describe('express', () => {
    it('charges the express fee under the threshold', () => {
      expect(getDeliveryFee(2000, 'express')).toBe(499);
    });

    it('charges the express fee above the threshold', () => {
      expect(getDeliveryFee(3010, 'express')).toBe(499);
    });
  });
});

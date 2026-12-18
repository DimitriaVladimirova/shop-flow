import { describe, expect, it } from 'vitest';
import type { Product } from '../shared/types/catalog';
import { seedProducts } from './seed';
import { priceOrder } from './orders';

function makeProduct(overrides: Partial<Product>): Product {
  return { ...seedProducts[0], ...overrides };
}

const apple = makeProduct({ id: 'apple', name: 'Apple', price: 250, stock: 10 });
const bread = makeProduct({ id: 'bread', name: 'Bread', price: 349, stock: 2 });
const products = [apple, bread];

describe('priceOrder', () => {
  it('prices the items from the product data', () => {
    const result = priceOrder(
      [
        { productId: 'apple', quantity: 2 },
        { productId: 'bread', quantity: 1 },
      ],
      products,
    );

    expect(result).toEqual({
      ok: true,
      items: [
        { productId: 'apple', name: 'Apple', price: 250, quantity: 2 },
        { productId: 'bread', name: 'Bread', price: 349, quantity: 1 },
      ],
      subtotal: 849,
    });
  });
  it('rejects a quantity above the stock', () => {
    const result = priceOrder(
      [
        { productId: 'apple', quantity: 2 },
        { productId: 'bread', quantity: 3 },
      ],
      products,
    );

    expect(result).toEqual({
      ok: false,
      unavailable: ['bread'],
    });
  });

  it('accepts a quantity exactly equal to the stock', () => {
    const result = priceOrder(
      [
        { productId: 'apple', quantity: 1 },
        { productId: 'bread', quantity: 2 },
      ],
      products,
    );

    expect(result.ok).toBe(true);
  });

  it('lists every unavailable product', () => {
    const result = priceOrder(
      [
        { productId: 'apple', quantity: 50 },
        { productId: 'bread', quantity: 50 },
      ],
      products,
    );
    expect(result).toEqual({
      ok: false,
      unavailable: ['apple', 'bread'],
    });
  });

  it('rejects a product that does not exist', () => {
    const result = priceOrder([{ productId: 'unicorn', quantity: 1 }], products);

    expect(result).toEqual({
      ok: false,
      unavailable: ['unicorn'],
    });
  });
});

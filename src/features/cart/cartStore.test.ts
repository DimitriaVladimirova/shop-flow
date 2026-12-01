import { beforeEach, describe, expect, it } from 'vitest';
import { seedProducts } from '../../mocks/seed';
import { selectCount, useCartStore, selectTotal } from './cartStore';

const apples = seedProducts[0];
const milk = seedProducts[6];
const soldOutPan = seedProducts[18];

describe('cart store', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it('adds a new product with the chosen quantity', () => {
    useCartStore.getState().addItem(apples, 2);
    const { items } = useCartStore.getState();

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ productId: apples.id, quantity: 2 });
  });

  it('increases the quantity when the same product is added again', () => {
    useCartStore.getState().addItem(apples, 2);
    useCartStore.getState().addItem(apples, 1);
    const { items } = useCartStore.getState();

    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(3);
  });

  it('does not go above the stock', () => {
    useCartStore.getState().addItem(apples, 20);
    useCartStore.getState().addItem(apples, 10);

    expect(useCartStore.getState().items[0].quantity).toBe(24);
  });

  it('does not add a sold-out product', () => {
    useCartStore.getState().addItem(soldOutPan, 1);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('removes an item', () => {
    useCartStore.getState().addItem(apples, 1);
    useCartStore.getState().addItem(milk, 1);

    useCartStore.getState().removeItem(apples.id);

    const { items } = useCartStore.getState();

    expect(items).toHaveLength(1);
    expect(items[0].productId).toBe(milk.id);
  });

  it('calculates the total in cents', () => {
    useCartStore.getState().addItem(apples, 2);
    useCartStore.getState().addItem(milk, 1);

    expect(selectTotal(useCartStore.getState())).toBe(757);
  });

  it('counts all quantities', () => {
    useCartStore.getState().addItem(apples, 2);
    useCartStore.getState().addItem(milk, 1);

    expect(selectCount(useCartStore.getState())).toBe(3);
  });

  it('sets the quantity of an item', () => {
    useCartStore.getState().addItem(apples, 2);
    useCartStore.getState().setQuantity(apples.id, 5);
    const { items } = useCartStore.getState();
    expect(items[0].quantity).toBe(5);
  });

  it('does not set the quantity above the stock', () => {
    useCartStore.getState().addItem(apples, 2);
    useCartStore.getState().setQuantity(apples.id, 100);

    expect(useCartStore.getState().items[0].quantity).toBe(24);
  });
});

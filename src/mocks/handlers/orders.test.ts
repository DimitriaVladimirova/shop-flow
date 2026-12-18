import { describe, expect, it } from 'vitest';
import { createToken } from '../auth';
import { seedUsers } from '../seed';
import { getDb } from '../db';

const [demoUser, demoAdmin] = seedUsers;

const address = {
  name: 'Ann',
  phone: '0888812345',
  street: '1 Main St',
  city: 'Sofia',
  postalCode: '1000',
};

function placeOrder(body: unknown, user = demoUser) {
  return fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${createToken(user)}`,
    },
    body: JSON.stringify(body),
  });
}

function getWithToken(path: string, user = demoUser) {
  return fetch(path, {
    headers: { Authorization: `Bearer ${createToken(user)}` },
  });
}

describe('POST /api/orders', () => {
  it('calculates the total on the server, ignoring prices from the client', async () => {
    const product = getDb().products[0];

    const response = await placeOrder({
      items: [{ productId: product.id, quantity: 1, price: 1 }],
      address,
      deliveryMethod: 'express',
      idempotencyKey: 'key-1',
    });
    const order = await response.json();

    expect(response.status).toBe(201);

    expect(order.items[0].price).toBe(product.price);
    expect(order.total).toBe(product.price + 499);
  });

  it('returns 409 for out of stock product', async () => {
    const product = getDb().products[0];
    const stockBefore = product.stock;

    const response = await placeOrder({
      items: [{ productId: product.id, quantity: product.stock + 1 }],
      address,
      deliveryMethod: 'express',
      idempotencyKey: 'key-1',
    });

    const body = await response.json();

    expect(response.status).toBe(409);
    expect(body.unavailable).toEqual([product.id]);
    expect(getDb().products[0].stock).toBe(stockBefore);
  });

  it('creates only one order for the same idempotency key', async () => {
    const product = getDb().products[0];
    const stockBefore = product.stock;
    const body = {
      items: [{ productId: product.id, quantity: 1 }],
      address,
      deliveryMethod: 'standard',
      idempotencyKey: 'key-same',
    };

    const firstResponse = await placeOrder(body);
    const first = await firstResponse.json();

    const secondResponse = await placeOrder(body);
    const second = await secondResponse.json();

    expect(second.id).toBe(first.id);
    expect(getDb().orders).toHaveLength(1);
    expect(getDb().products[0].stock).toBe(stockBefore - 1);
  });

  it('requires a logged-in user', async () => {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [{ productId: getDb().products[0].id, quantity: 1 }],
        address,
        deliveryMethod: 'standard',
        idempotencyKey: 'key-guest',
      }),
    });

    expect(response.status).toBe(401);
    expect(getDb().orders).toHaveLength(0);
  });
});

describe('GET /api/orders/:id', () => {
  it("returns 404 for another user's orders", async () => {
    const product = getDb().products[0];
    const placed = await placeOrder({
      items: [{ productId: product.id, quantity: 1 }],
      address,
      deliveryMethod: 'standard',
      idempotencyKey: 'key-owner',
    });

    const order = await placed.json();
    const response = await getWithToken(`/api/orders/${order.id}`, demoAdmin);

    expect(response.status).toBe(404);
  });

  it('returns 200 for own orders', async () => {
    const product = getDb().products[0];
    const placed = await placeOrder({
      items: [{ productId: product.id, quantity: 1 }],
      address,
      deliveryMethod: 'standard',
      idempotencyKey: 'key-owner',
    });

    const order = await placed.json();
    const response = await getWithToken(`/api/orders/${order.id}`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.id).toBe(order.id);
  });

  it('shows only your own orders', async () => {
    const product = getDb().products[0];
    await placeOrder({
      items: [{ productId: product.id, quantity: 1 }],
      address,
      deliveryMethod: 'standard',
      idempotencyKey: 'key-owner',
    });

    await placeOrder(
      {
        items: [{ productId: product.id, quantity: 1 }],
        address,
        deliveryMethod: 'standard',
        idempotencyKey: 'key-admin',
      },
      demoAdmin,
    );

    const response = await getWithToken('/api/orders');
    const order = await response.json();

    expect(order).toHaveLength(1);
    expect(order[0].userId).toBe(demoUser.id);
  });
});

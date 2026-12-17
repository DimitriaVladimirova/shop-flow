import { http, delay, HttpResponse } from 'msw';
import { responseDelay } from '../randomDelay';
import { requireUser } from '../auth';
import { priceOrder, type OrderLineInput } from '../orders';
import type { Address, DeliveryMethod, Order } from '../../shared/types/order';
import { getDb, saveDb, type DbOrder } from '../db';
import { getDeliveryFee } from '../../shared/lib/delivery';

type CreateOrderBody = {
  items: OrderLineInput[];
  address: Address;
  deliveryMethod: DeliveryMethod;
  idempotencyKey: string;
};

function toPublicOrder(order: DbOrder): Order {
  return {
    id: order.id,
    userId: order.userId,
    items: order.items,
    address: order.address,
    deliveryMethod: order.deliveryMethod,
    subtotal: order.subtotal,
    deliveryFee: order.deliveryFee,
    total: order.total,
    status: order.status,
    createdAt: order.createdAt,
  };
}

export const orderHandlers = [
  http.post('/api/orders', async ({ request }) => {
    await delay(responseDelay());

    const user = requireUser(request);

    if (user instanceof Response) {
      return user;
    }

    const { items, address, deliveryMethod, idempotencyKey } =
      (await request.json()) as CreateOrderBody;

    const existingOrder = getDb().orders.find(
      (dbOrder) => dbOrder.userId === user.id && dbOrder.idempotencyKey === idempotencyKey,
    );

    if (existingOrder) {
      return HttpResponse.json(toPublicOrder(existingOrder), { status: 201 });
    }

    const result = priceOrder(items, getDb().products);

    if (!result.ok) {
      return HttpResponse.json(
        {
          message: 'Some items are unavailable',
          unavailable: result.unavailable,
        },
        { status: 409 },
      );
    }

    const deliveryFee = getDeliveryFee(result.subtotal, deliveryMethod);
    const total = result.subtotal + deliveryFee;

    const db = getDb();

    for (const item of result.items) {
      const product = db.products.find((dbProduct) => dbProduct.id === item.productId);

      if (product) {
        product.stock -= item.quantity;
      }
    }

    const newOrder: DbOrder = {
      id: crypto.randomUUID(),
      userId: user.id,
      items: result.items,
      address,
      deliveryMethod,
      subtotal: result.subtotal,
      deliveryFee,
      total,
      status: 'placed',
      createdAt: new Date().toISOString(),
      idempotencyKey,
    };

    getDb().orders.push(newOrder);
    saveDb();

    return HttpResponse.json(toPublicOrder(newOrder), { status: 201 });
  }),

  http.get('/api/orders', async ({ request }) => {
    await delay(responseDelay());

    const user = requireUser(request);

    if (user instanceof Response) {
      return user;
    }

    const orders = getDb()
      .orders.filter((order) => order.userId === user.id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    return HttpResponse.json(orders.map(toPublicOrder));
  }),

  http.get('/api/orders/:id', async ({ request, params }) => {
    await delay(responseDelay());

    const user = requireUser(request);

    if (user instanceof Response) {
      return user;
    }

    const orderId = params.id;
    const order = getDb().orders.find((o) => o.id === orderId && o.userId === user.id);

    if (!order) {
      return HttpResponse.json({ message: 'Order not found' }, { status: 404 });
    }

    return HttpResponse.json(toPublicOrder(order));
  }),
];

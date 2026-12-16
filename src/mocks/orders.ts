import type { Product } from '../shared/types/catalog';
import type { OrderItem } from '../shared/types/order';

export type OrderLineInput = {
  productId: string;
  quantity: number;
};

type PriceResult =
  { ok: true; items: OrderItem[]; subtotal: number } | { ok: false; unavailable: string[] };

export function priceOrder(lines: OrderLineInput[], products: Product[]): PriceResult {
  const items: OrderItem[] = [];
  const unavailable: string[] = [];

  for (const line of lines) {
    const product = products.find((p) => p.id === line.productId);

    if (!product || product.stock < line.quantity) {
      unavailable.push(line.productId);
      continue;
    }

    items.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: line.quantity,
    });
  }

  if (unavailable.length > 0) {
    return { ok: false, unavailable };
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { ok: true, items, subtotal };
}

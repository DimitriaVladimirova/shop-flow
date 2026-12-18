import { formatPrice } from '../../shared/lib/formatPrice';
import { Card } from '../../shared/ui/Card';
import { getDeliveryFee } from '../../shared/lib/delivery';

type OrderSummaryProps = {
  itemCount: number;
  subtotal: number;
};

export function OrderSummary({ itemCount, subtotal }: OrderSummaryProps) {
  const fee = getDeliveryFee(subtotal);
  const total = subtotal + fee;
  const itemWord = itemCount === 1 ? 'item' : 'items';

  return (
    <Card title="Order summary" tone="info">
      <dl className="flex flex-col gap-4 ">
        <div className="flex justify-between text-paragraph text-second-text">
          <dt>
            Subtotal ({itemCount} {itemWord})
          </dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-paragraph text-second-text">
          <dt>Delivery</dt>
          <dd>{fee === 0 ? 'Free' : formatPrice(fee)}</dd>
        </div>

        <div className="flex justify-between border-t pt-4 border-light-gray-2 text-h5 font-bold">
          <dt className="text-dark">Total</dt>
          <dd className="text-primary">{formatPrice(total)}</dd>
        </div>
      </dl>
    </Card>
  );
}

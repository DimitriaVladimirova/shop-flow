import { Link } from 'react-router';
import { useCartStore } from './cartStore';
import type { CartItem } from './types';
import { formatPrice } from '../../shared/lib/formatPrice';
import { QuantityStepper } from '../../shared/ui/QuantityStepper';
import { Trash } from 'lucide-react';

type CartItemRowProps = {
  item: CartItem;
  onNavigate?: () => void;
};

export function CartItemRow({ item, onNavigate }: CartItemRowProps) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <li className="flex gap-4 border-b border-light-gray-2 py-4">
      <img src={item.image} alt="" className="size-28 shrink-0 rounded-lg object-cover" />
      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-h6 font-bold text-dark ">
          <Link className="hover:text-primary" to={`/p/${item.slug}`} onClick={onNavigate}>
            {item.name}
          </Link>
        </h3>
        <div className="flex items-baseline gap-1 text-small text-second-text">
          <span>{formatPrice(item.price)}</span>
          <span>/ {item.unit}</span>
        </div>
        <div>
          <QuantityStepper
            value={item.quantity}
            max={item.stock}
            onChange={(newQuantity) => setQuantity(item.productId, newQuantity)}
          />
        </div>
      </div>
      <div className="flex flex-col items-end justify-between">
        <span className="text-h6 font-bold text-dark">
          {formatPrice(item.price * item.quantity)}
        </span>
        <button
          type="button"
          aria-label={`Remove ${item.name}`}
          onClick={() => removeItem(item.productId)}
          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-second-text hover:text-danger"
        >
          <Trash aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

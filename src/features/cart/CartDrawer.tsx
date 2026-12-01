import { Link } from 'react-router';
import { formatPrice } from '../../shared/lib/formatPrice';
import { Drawer } from '../../shared/ui/Drawer';
import { CartItemRow } from './CartItemRow';
import { selectTotal, useCartStore } from './cartStore';
import { buttonClasses } from '../../shared/ui/buttonClasses';
import { EmptyState } from '../../shared/ui/EmptyState';

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const items = useCartStore((state) => state.items);
  const total = useCartStore(selectTotal);
  const isEmpty = items.length === 0;

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Your cart"
      footer={
        isEmpty ? undefined : (
          <div className="flex flex-col gap-4">
            <div className="flex justify-between text-h5 font-bold text-dark">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <p className="text-small text-second-text">Delivery is calculated at checkout.</p>
            <Link
              to="/checkout"
              onClick={onClose}
              className={buttonClasses({ className: 'w-full' })}
            >
              Checkout
            </Link>
          </div>
        )
      }
    >
      {isEmpty ? (
        <EmptyState
          title="Your cart is empty"
          description="Browse the shop and add something you like."
          action={
            <Link to="/shop" onClick={onClose} className={buttonClasses()}>
              Start shopping
            </Link>
          }
        />
      ) : (
        <ul>
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} onNavigate={onClose} />
          ))}
        </ul>
      )}
    </Drawer>
  );
}

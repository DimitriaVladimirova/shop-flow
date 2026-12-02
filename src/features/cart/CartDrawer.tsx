import { Link } from 'react-router';
import { Drawer } from '../../shared/ui/Drawer';
import { CartItemRow } from './CartItemRow';
import { selectCount, selectTotal, useCartStore } from './cartStore';
import { buttonClasses } from '../../shared/ui/buttonClasses';
import { EmptyState } from '../../shared/ui/EmptyState';
import { OrderSummary } from './OrderSummary';

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore(selectTotal);
  const isEmpty = items.length === 0;
  const count = useCartStore(selectCount);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Your cart"
      footer={
        isEmpty ? undefined : (
          <div className="flex flex-col gap-4">
            <OrderSummary itemCount={count} subtotal={subtotal}></OrderSummary>

            <Link
              to="/checkout"
              onClick={onClose}
              className={buttonClasses({ className: 'w-full' })}
            >
              Checkout
            </Link>
            <button
              type="button"
              onClick={onClose}
              className={buttonClasses({ variant: 'outline', className: 'w-full' })}
            >
              Continue shopping
            </button>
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

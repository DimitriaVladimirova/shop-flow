import { Drawer } from '../../shared/ui/Drawer';
import { useCartStore } from './cartStore';

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const items = useCartStore((state) => state.items);

  return (
    <Drawer open={open} onClose={onClose} title="Your cart">
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.productId}>
            {item.name} x {item.quantity}
          </li>
        ))}
      </ul>
    </Drawer>
  );
}

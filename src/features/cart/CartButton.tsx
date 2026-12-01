import { ShoppingCart } from 'lucide-react';
import { selectCount, useCartStore } from './cartStore';

type CartButtonProps = {
  onClick: () => void;
};

export function CartButton({ onClick }: CartButtonProps) {
  const count = useCartStore(selectCount);
  const itemWord = count === 1 ? 'item' : 'items';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Cart + ${count} ${itemWord}`}
      className="relative inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-dark hover:bg-light-gray-1"
    >
      <ShoppingCart aria-hidden="true" className="size-6" />
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-primary text-small font-bold text-white"
        >
          {count}
        </span>
      )}
    </button>
  );
}

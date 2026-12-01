import { Outlet } from 'react-router';
import { Footer } from '../shared/layout/Footer';
import { Header } from '../shared/layout/Header';
import { ResetMockDataButton } from '../mocks/ResetMockDataButton';
import { useState } from 'react';
import { CartButton } from '../features/cart/CartButton';
import { CartDrawer } from '../features/cart/CartDrawer';

export function Layout() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-light-gray-1">
      <Header actions={<CartButton onClick={() => setIsCartOpen(true)} />} />
      <CartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {import.meta.env.DEV && import.meta.env.VITE_USE_MOCKS === 'true' && <ResetMockDataButton />}
    </div>
  );
}

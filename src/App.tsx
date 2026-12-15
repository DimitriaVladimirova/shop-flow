import { DevUiPage } from './app/DevUiPage';

import { Routes, Route } from 'react-router';
import { Layout } from './app/Layout';
import { ShopPage } from './features/catalog/ShopPage';
import { NotFoundPage } from './app/NotFoundPage';
import { ProductPage } from './features/catalog/ProductPage';
import { LoginPage } from './features/auth/LoginPage';
import { RegisterPage } from './features/auth/RegisterPage';
import { GuestOnly } from './features/auth/GuestOnly';
import { RequireAuth } from './features/auth/RequireAuth';
import { ProfilePage } from './features/profile/ProfilePage';
import { RequirePermission } from './features/auth/RequirePermission';
import { AdminPage } from './features/admin/AdminPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ShopPage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route element={<GuestOnly />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>
        <Route element={<RequireAuth />}>
          <Route path="profile" element={<ProfilePage />} />

          <Route element={<RequirePermission permission="admin:access" />}>
            <Route path="admin" element={<AdminPage />} />
          </Route>
        </Route>
        <Route path="p/:slug" element={<ProductPage />} />
        <Route path="c/:groupSlug" element={<ShopPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      {import.meta.env.DEV && <Route path="dev/ui" element={<DevUiPage />} />}
    </Routes>
  );
}

export default App;

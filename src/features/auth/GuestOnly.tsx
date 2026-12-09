import { Navigate, Outlet } from 'react-router';
import { selectIsLoggedIn, useAuthStore } from './authStore';

export function GuestOnly() {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

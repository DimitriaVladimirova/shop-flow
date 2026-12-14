import { Navigate, Outlet } from 'react-router';
import { selectIsLoggedIn, useAuthStore } from './authStore';
import { useRedirectTarget } from './redirect';

export function GuestOnly() {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);
  const redirectTo = useRedirectTarget();

  if (isLoggedIn) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}

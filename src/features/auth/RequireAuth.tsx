import { Navigate, Outlet, useLocation } from 'react-router';
import { selectIsLoggedIn, useAuthStore } from './authStore';

export function RequireAuth() {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);
  const location = useLocation();

  if (!isLoggedIn) {
    const currentPage = location.pathname + location.search;

    return <Navigate to={`/login?redirect=${encodeURIComponent(currentPage)}`} replace />;
  }

  return <Outlet />;
}

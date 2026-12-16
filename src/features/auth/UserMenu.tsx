import { Link, useNavigate } from 'react-router';
import { useAuthStore } from './authStore';
import { useMutation } from '@tanstack/react-query';
import { logout } from './api';
import { User } from 'lucide-react';
import { usePermission } from './permissions';

export function UserMenu() {
  const user = useAuthStore((state) => state.user);
  const canAccessAdmin = usePermission('admin:access');
  const clearSession = useAuthStore((state) => state.clearSession);
  const navigate = useNavigate();

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSettled: () => {
      clearSession();
      navigate('/', { replace: true });
    },
  });

  if (!user) {
    return (
      <div className="flex items-center gap-1 text-h6 font-bold text-primary">
        <Link to="/login" className="inline-flex items-center gap-2 hover:underline">
          <User className="size-3" aria-hidden="true" />
          Login
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/register" className="hover:underline">
          Register
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {canAccessAdmin && (
        <Link to="/admin" className="text-h6 font-bold text-primary hover:underline">
          Admin
        </Link>
      )}
      <span className="text-h6 font-bold text-dark">{user.name}</span>

      <button
        type="button"
        onClick={() => logoutMutation.mutate()}
        disabled={logoutMutation.isPending}
        className="cursor-pointer text-h6 font-bold text-primary hover:underline disabled:opacity-60"
      >
        Log out
      </button>
    </div>
  );
}

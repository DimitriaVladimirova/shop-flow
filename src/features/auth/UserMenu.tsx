import { Link, useNavigate } from 'react-router';
import { useAuthStore } from './authStore';
import { useMutation } from '@tanstack/react-query';
import { logout } from './api';
import { User } from 'lucide-react';

export function UserMenu() {
  const user = useAuthStore((state) => state.user);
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
      <Link
        to="/login"
        className="inline-flex items-center gap-2 text-h6 font-bold text-primary hover:underline"
      >
        <User className="size-3" aria-hidden="true" />
        Login / Register
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3">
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

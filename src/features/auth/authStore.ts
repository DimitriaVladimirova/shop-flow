import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../../shared/types/auth';

type AuthState = {
  token: string | null;
  user: User | null;
  setSession: (token: string, user: User) => void;
  clearSession: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setSession: (token, user) => set({ token, user }),
      clearSession: () => set({ token: null, user: null }),
    }),
    {
      name: 'shopflow-auth',
      version: 1,
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
);

export function selectIsLoggedIn(state: AuthState) {
  return state.token !== null;
}

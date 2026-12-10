import { beforeEach, describe, expect, it } from 'vitest';
import type { User } from '../../shared/types/auth';
import { selectIsLoggedIn, useAuthStore } from './authStore';

const user: User = {
  id: 'u1',
  name: 'Demo user',
  email: 'user@shop.test',
  role: 'user',
};

const token = 'test-token';

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: null, user: null });
  });

  it('stores the token and the user', () => {
    useAuthStore.getState().setSession(token, user);

    const state = useAuthStore.getState();

    expect(state.token).toBe(token);
    expect(state.user).toEqual(user);
  });

  it('clears the session', () => {
    useAuthStore.getState().setSession(token, user);
    useAuthStore.getState().clearSession();

    const state = useAuthStore.getState();

    expect(state.token).toBeNull();
    expect(state.user).toBeNull();
  });

  it('is not logged in without a session', () => {
    const isLoggedIn = selectIsLoggedIn(useAuthStore.getState());

    expect(isLoggedIn).toBe(false);
  });

  it('is logged in after setting a session', () => {
    useAuthStore.getState().setSession(token, user);
    const isLoggedIn = selectIsLoggedIn(useAuthStore.getState());

    expect(isLoggedIn).toBe(true);
  });
});

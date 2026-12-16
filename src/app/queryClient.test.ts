import { afterEach, describe, expect, it } from 'vitest';
import type { User } from '../shared/types/auth';
import { clearCacheOnLogout, createQueryClient } from './queryClient';
import { useAuthStore } from '../features/auth/authStore';

const user: User = { id: 'u1', name: 'Demo User', email: 'user@shop.test', role: 'user' };

describe('clearCacheOnLogout', () => {
  let unsubscribe = () => {};

  afterEach(() => {
    unsubscribe();
  });

  it('clears the cache when the session ends', () => {
    const queryClient = createQueryClient({ retry: false });
    unsubscribe = clearCacheOnLogout(queryClient);
    useAuthStore.getState().setSession('test-token', user);
    queryClient.setQueryData(['private-test'], { secret: 1 });

    useAuthStore.getState().clearSession();

    expect(queryClient.getQueryData(['private-test'])).toBeUndefined();
  });

  it('keeps the cache when someone logs in', () => {
    const queryClient = createQueryClient({ retry: false });
    unsubscribe = clearCacheOnLogout(queryClient);

    queryClient.setQueryData(['private-test'], { secret: 1 });
    useAuthStore.getState().setSession('test-token', user);

    expect(queryClient.getQueryData(['private-test'])).toEqual({ secret: 1 });
  });

  it('keeps the cache when the session is cleared while logged out', () => {
    const queryClient = createQueryClient({ retry: false });
    unsubscribe = clearCacheOnLogout(queryClient);

    queryClient.setQueryData(['private-test'], { secret: 1 });
    useAuthStore.getState().clearSession();

    expect(queryClient.getQueryData(['private-test'])).toEqual({ secret: 1 });
  });
});

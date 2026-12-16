import { QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { setTokenGetter } from '../shared/api/httpClient';
import { useAuthStore } from '../features/auth/authStore';
import { clearCacheOnLogout, createQueryClient } from './queryClient';

setTokenGetter(() => useAuthStore.getState().token);

const queryClient = createQueryClient();
clearCacheOnLogout(queryClient);

export function AppProviders({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../features/auth/authStore';
import { HttpError } from '../shared/api/httpClient';

function handleAuthError(error: Error) {
  if (!(error instanceof HttpError) || error.status !== 401) {
    return;
  }

  useAuthStore.getState().clearSession();
}

function shouldRetry(failureCount: number, error: Error) {
  if (error instanceof HttpError && error.status >= 400 && error.status < 500) {
    return false;
  }
  return failureCount < 3;
}

type Options = {
  retry?: boolean | ((failureCount: number, error: Error) => boolean);
};

export function createQueryClient({ retry = shouldRetry }: Options = {}) {
  return new QueryClient({
    queryCache: new QueryCache({ onError: handleAuthError }),
    mutationCache: new MutationCache({ onError: handleAuthError }),
    defaultOptions: {
      queries: { retry },
    },
  });
}

export function clearCacheOnLogout(queryClient: QueryClient) {
  return useAuthStore.subscribe((state, previousState) => {
    if (previousState.token && !state.token) {
      queryClient.clear();
    }
  });
}

import { useSearchParams } from 'react-router';

export function getSafeRedirect(value: string | null): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) {
    return '/';
  }

  return value;
}

export function useRedirectTarget() {
  const [searchParams] = useSearchParams();
  return getSafeRedirect(searchParams.get('redirect'));
}

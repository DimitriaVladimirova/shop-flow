import { describe, it, expect, afterEach } from 'vitest';
import { getJson, HttpError, postJson, setTokenGetter } from './httpClient';
import type { ProductGroup } from '../types/catalog';
import { server } from '../../mocks/server';
import { http, HttpResponse } from 'msw';

describe('httpClient', () => {
  afterEach(() => {
    setTokenGetter(() => null);
  });

  it('returns the JSON for a successful response', async () => {
    const groups = await getJson<ProductGroup[]>('/api/groups');
    expect(groups).toHaveLength(7);
  });

  it('throws an HttpError for an error response', async () => {
    await expect(getJson('/api/products/does-not-exist')).rejects.toThrow(HttpError);
  });

  it('includes the status code in the error', async () => {
    await expect(getJson('/api/products/does-not-exist')).rejects.toMatchObject({ status: 404 });
  });

  it('sends the body with postJson and returns the JSON', async () => {
    server.use(
      http.post('/api/test/echo', async ({ request }) => {
        const body = await request.json();

        return HttpResponse.json(body);
      }),
    );
    const result = await postJson('/api/test/echo', { name: 'Apple' });

    expect(result).toEqual({ name: 'Apple' });
  });

  it('returns undefined for a 204 response', async () => {
    server.use(
      http.post('/api/test/no-content', () => {
        return new HttpResponse(null, { status: 204 });
      }),
    );
    const result = await postJson('/api/test/no-content');

    expect(result).toBeUndefined();
  });

  it('throws an HttpError with the status for postJson', async () => {
    server.use(
      http.post('/api/test/error', () => {
        return HttpResponse.json({ message: 'Nope' }, { status: 401 });
      }),
    );
    await expect(postJson('/api/test/error')).rejects.toMatchObject({ status: 401 });
  });

  it('sends the token in the Authorization header', async () => {
    setTokenGetter(() => 'test-token');
    server.use(
      http.get('/api/test/auth-header', ({ request }) =>
        HttpResponse.json({ authorization: request.headers.get('Authorization') }),
      ),
    );
    const result = await getJson<{ authorization: string | null }>('/api/test/auth-header');

    expect(result.authorization).toBe('Bearer test-token');
  });
});

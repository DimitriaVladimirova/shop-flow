import { describe, expect, it } from 'vitest';

function postJson(url: string, body: unknown) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('auth handlers', () => {
  it('logs in with correct credentials', async () => {
    const response = await postJson('/api/auth/login', {
      email: 'user@shop.test',
      password: 'user1234',
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(typeof body.token).toBe('string');
    expect(body.user.email).toBe('user@shop.test');
    expect(body.user).not.toHaveProperty('password');
  });

  it('returns 401 for a wrong password', async () => {
    const response = await postJson('/api/auth/login', {
      email: 'user@shop.test',
      password: 'user4321',
    });
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.message).toBe('Invalid email or password');
  });

  it('returns 401 for a wrong email', async () => {
    const response = await postJson('/api/auth/login', {
      email: 'user1@shop.test',
      password: 'user1234',
    });
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.message).toBe('Invalid email or password');
  });

  it('returns 409 when the email is already registered', async () => {
    const response = await postJson('/api/auth/register', {
      email: 'user@shop.test',
      password: 'user1234',
      name: 'User Demo',
    });
    const body = await response.json();

    expect(response.status).toBe(409);
    expect(body.message).toBe('User already exists');
  });

  it('registers a new user, saves it and returns 201', async () => {
    const response = await postJson('/api/auth/register', {
      email: 'new@shop.test',
      password: 'user12345',
      name: 'New User',
    });
    const body = await response.json();

    expect(response.status).toBe(201);
    expect(typeof body.token).toBe('string');
    expect(body.user).not.toHaveProperty('password');

    const loginResponse = await postJson('/api/auth/login', {
      email: 'new@shop.test',
      password: 'user12345',
    });

    expect(loginResponse.status).toBe(200);
  });

  it('returns 401 from /me without a token', async () => {
    const response = await fetch('/api/auth/me');
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.message).toBe('Unauthorized');
  });

  it('returns the user from /me with a valid token', async () => {
    const loginResponse = await postJson('/api/auth/login', {
      email: 'user@shop.test',
      password: 'user1234',
    });
    const { token } = await loginResponse.json();

    const response = await fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.email).toBe('user@shop.test');
  });

  it('returns 204 when user logout', async () => {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
    });

    expect(response.status).toBe(204);
  });
});

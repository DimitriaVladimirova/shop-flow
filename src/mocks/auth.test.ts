import { describe, expect, it } from 'vitest';
import { seedUsers } from './seed';
import { createToken, requireAdmin, requireUser } from './auth';

const [demoUser, demoAdmin] = seedUsers;

function requestWithToken(token: string) {
  return new Request('http://localhost/test', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

describe('requireAdmin', () => {
  it('returns 403 for a normal user', () => {
    const result = requireAdmin(requestWithToken(createToken(demoUser)));

    expect(result).toBeInstanceOf(Response);
    expect((result as Response).status).toBe(403);
  });

  it('returns the user for an admin', () => {
    const result = requireAdmin(requestWithToken(createToken(demoAdmin)));

    expect(result).not.toBeInstanceOf(Response);
    expect(result).toHaveProperty('email', 'admin@shop.test');
    expect(result).not.toHaveProperty('password');
  });
});

describe('requireUser', () => {
  it('returns 401 for an expired token', () => {
    const token = btoa(
      JSON.stringify({ userId: demoUser.id, role: 'user', exp: Date.now() - 1000 }),
    );
    const result = requireUser(requestWithToken(token));

    expect(result).toBeInstanceOf(Response);
    expect((result as Response).status).toBe(401);
  });
});

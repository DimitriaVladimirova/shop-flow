import { describe, expect, it } from 'vitest';
import { loginSchema, registerSchema } from './schemas';

describe('loginSchema', () => {
  it('accepts a valid email and password', () => {
    const result = loginSchema.safeParse({ email: 'user@shop.test', password: 'user1234' });

    expect(result.success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = loginSchema.safeParse({ email: 'not-an-email', password: '12345678' });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(['email']);
  });

  it('rejects a 7 characters password', () => {
    const result = loginSchema.safeParse({ email: 'user@shop.test', password: '1234567' });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(['password']);
  });
});

describe('registerSchema', () => {
  it('accepts valid data with matching passwords', () => {
    const result = registerSchema.safeParse({
      name: 'Ann',
      email: 'ann@shop.test',
      password: 'ann12345',
      confirmPassword: 'ann12345',
    });

    expect(result.success).toBe(true);
  });

  it('rejects mismatching passwords', () => {
    const result = registerSchema.safeParse({
      name: 'Ann',
      email: 'ann@shop.test',
      password: 'ann12345',
      confirmPassword: 'ann123456',
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(['confirmPassword']);
  });

  it('reports a short password and mismatching passwords together', () => {
    const result = registerSchema.safeParse({
      name: 'Ann',
      email: 'ann@shop.test',
      password: 'ann1234',
      confirmPassword: 'ann12345',
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues.map((issue) => issue.path)).toEqual([
      ['password'],
      ['confirmPassword'],
    ]);
  });
});

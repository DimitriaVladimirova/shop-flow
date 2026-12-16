import { describe, expect, it } from 'vitest';
import { getSafeRedirect } from './redirect';

describe('getSafeRedirect', () => {
  it('keeps a path inside the app', () => {
    expect(getSafeRedirect('/account')).toBe('/account');
  });

  it('falls back to home when there is no redirect', () => {
    expect(getSafeRedirect(null)).toBe('/');
  });

  it('keeps a query string', () => {
    expect(getSafeRedirect('/account?tab=orders')).toBe('/account?tab=orders');
  });

  it('rejects a full address to another site', () => {
    expect(getSafeRedirect('https://evil.example')).toBe('/');
  });

  it('rejects a protocol-relative address', () => {
    expect(getSafeRedirect('//evil.example')).toBe('/');
  });

  it('rejects a path without a leading slash', () => {
    expect(getSafeRedirect('account')).toBe('/');
  });
});

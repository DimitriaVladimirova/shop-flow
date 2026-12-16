import { describe, expect, it } from 'vitest';
import { hasPermission } from './permissions';

describe('hasPermission', () => {
  it('lets an admin access the admin area', () => {
    expect(hasPermission('admin', 'admin:access')).toBe(true);
  });

  it('does not let a user access the admin area', () => {
    expect(hasPermission('user', 'admin:access')).toBe(false);
  });

  it('does not let a guest access the admin area', () => {
    expect(hasPermission(undefined, 'admin:access')).toBe(false);
  });
});

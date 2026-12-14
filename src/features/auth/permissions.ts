import type { Role } from '../../shared/types/auth';
import { useAuthStore } from './authStore';

export type Permission = 'admin:access';

const PERMISSIONS: Record<Role, Permission[]> = {
  user: [],
  admin: ['admin:access'],
};

export function hasPermission(role: Role | undefined, permission: Permission): boolean {
  if (!role) {
    return false;
  }
  return PERMISSIONS[role].includes(permission);
}

export function usePermission(permission: Permission): boolean {
  const role = useAuthStore((state) => state.user?.role);

  return hasPermission(role, permission);
}

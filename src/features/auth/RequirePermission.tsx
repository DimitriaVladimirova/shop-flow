import { Outlet } from 'react-router';
import { usePermission, type Permission } from './permissions';
import { NoAccessPage } from './NoAccessPage';

type RequirePermissionProps = {
  permission: Permission;
};
export function RequirePermission({ permission }: RequirePermissionProps) {
  const hasAccess = usePermission(permission);

  if (!hasAccess) {
    return <NoAccessPage />;
  }

  return <Outlet />;
}

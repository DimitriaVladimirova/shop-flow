import { PageHeader } from '../../shared/layout/PageHeader';
import { useAuthStore } from '../auth/authStore';

export function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  return (
    <>
      <PageHeader
        title="Profile"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Profile' }]}
      />
      <div className="mx-auto max-w-6xl px-6 py-6">
        <p className="text-paragraph text-dark">Logged in as {user?.name}</p>
      </div>
    </>
  );
}

import { ShieldX } from 'lucide-react';
import { EmptyState } from '../../shared/ui/EmptyState';
import { Link } from 'react-router';
import { buttonClasses } from '../../shared/ui/buttonClasses';
import { PageHeader } from '../../shared/layout/PageHeader';

export function NoAccessPage() {
  return (
    <>
      <PageHeader
        title="No access"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'No access' }]}
      />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <EmptyState
          icon={<ShieldX className="size-8" />}
          title="This page is only for admins"
          description="You don't have permission to view this page."
          action={
            <Link to="/" className={buttonClasses()}>
              Go to home page
            </Link>
          }
        />
      </div>
    </>
  );
}

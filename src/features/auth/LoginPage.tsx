import { Link } from 'react-router';
import { PageHeader } from '../../shared/layout/PageHeader';
import { Button } from '../../shared/ui/Button';
import { Input } from '../../shared/ui/Input';
import { AuthLayout } from './AuthLayout';

export function LoginPage() {
  return (
    <>
      <PageHeader
        title="Log in"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Log in' }]}
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <AuthLayout
          promoTitle="Welcome back to ShopFlow"
          promoText="Your orders, live tracking and saved addresses are one step away."
        >
          <form noValidate className="flex flex-col gap-6">
            <h2 className="text-dark text-h3 font-bold">Welcome back</h2>
            <p className="text-paragraph text-second-text">
              Log in to place orders, see your order history and track deliveries live.
            </p>
            <Input
              label="Email *"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
            />
            <Input label="Password *" type="password" autoComplete="current-password" />
            <Button className="w-full" type="submit">
              Log in
            </Button>
            <p className="text-paragraph text-second-text">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary font-bold">
                Register
              </Link>
            </p>
          </form>
        </AuthLayout>
      </div>
    </>
  );
}

import { Link, useNavigate } from 'react-router';
import { PageHeader } from '../../shared/layout/PageHeader';
import { Button } from '../../shared/ui/Button';
import { Input } from '../../shared/ui/Input';
import { AuthLayout } from './AuthLayout';
import { useForm } from 'react-hook-form';
import { loginSchema, type LoginFormValues } from './schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from './authStore';
import { useMutation } from '@tanstack/react-query';
import { login } from './api';
import { HttpError } from '../../shared/api/httpClient';
import { useRedirectTarget } from './redirect';

function getLogginErrorMessage(error: Error | null) {
  if (!error) {
    return null;
  }

  if (error instanceof HttpError && error.status === 401) {
    return 'Wrong email or password';
  }

  return 'Something went wrong. Please try again.';
}

export function LoginPage() {
  const setSession = useAuthStore((state) => state.setSession);
  const navigate = useNavigate();
  const redirectTo = useRedirectTarget();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setSession(data.token, data.user);
      navigate(redirectTo, { replace: true });
    },
  });

  const serverError = getLogginErrorMessage(loginMutation.error);

  function onSubmit(values: LoginFormValues) {
    loginMutation.mutate(values);
  }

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
          <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
            <h2 className="text-dark text-h3 font-bold">Welcome back</h2>
            <p className="text-paragraph text-second-text">
              Log in to place orders, see your order history and track deliveries live.
            </p>
            <Input
              label="Email *"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Password *"
              type="password"
              autoComplete="current-password"
              error={errors.password?.message}
              {...register('password')}
            />
            {serverError && (
              <p
                role="alert"
                className="rounded-md bg-danger-faded px-4 py-3 text-small text-danger"
              >
                {' '}
                {serverError}
              </p>
            )}
            <Button className="w-full" type="submit" loading={loginMutation.isPending}>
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

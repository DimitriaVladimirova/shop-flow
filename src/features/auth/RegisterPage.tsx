import { Link, useNavigate } from 'react-router';
import { HttpError } from '../../shared/api/httpClient';
import { useAuthStore } from './authStore';
import { useForm } from 'react-hook-form';
import { registerSchema, type RegisterFormValues } from './schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { registerAccount } from './api';
import { PageHeader } from '../../shared/layout/PageHeader';
import { AuthLayout } from './AuthLayout';
import { Input } from '../../shared/ui/Input';
import { Button } from '../../shared/ui/Button';

function getRegisterErrorMessage(error: Error | null) {
  if (!error) {
    return null;
  }

  if (error instanceof HttpError && error.status === 409) {
    return 'This email is already registered';
  }

  return 'Something went wrong. Please try again.';
}

export function RegisterPage() {
  const setSession = useAuthStore((state) => state.setSession);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  const registerMutation = useMutation({
    mutationFn: registerAccount,
    onSuccess: (data) => {
      setSession(data.token, data.user);
      navigate('/', { replace: true });
    },
  });

  const serverError = getRegisterErrorMessage(registerMutation.error);

  function onSubmit(values: RegisterFormValues) {
    registerMutation.mutate({ name: values.name, email: values.email, password: values.password });
  }

  return (
    <>
      <PageHeader
        title="Register"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Register' }]}
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <AuthLayout
          promoTitle="Join ShopFlow today"
          promoText="Create an account to check out faster and follow every delivery live."
        >
          <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
            <h2 className="text-dark text-h3 font-bold">Create your account</h2>
            <Input
              label="Full name *"
              type="text"
              placeholder="Jane Doe"
              autoComplete="name"
              error={errors.name?.message}
              {...register('name')}
            />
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
              hint="At least 8 characters."
              autoComplete="new-password"
              error={errors.password?.message}
              {...register('password')}
            />
            <Input
              label="Confirm password *"
              type="password"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />
            {serverError && (
              <p
                role="alert"
                className="rounded-md bg-danger-faded px-4 py-3 text-small text-danger"
              >
                {serverError}
              </p>
            )}
            <Button className="w-full" type="submit" loading={registerMutation.isPending}>
              Create account
            </Button>
            <p className="text-paragraph text-second-text">
              Already have an account?{' '}
              <Link to="/login" className="text-primary font-bold">
                Log in
              </Link>
            </p>
          </form>
        </AuthLayout>
      </div>
    </>
  );
}

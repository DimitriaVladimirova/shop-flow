import { describe, expect, it } from 'vitest';
import { useAuthStore } from './authStore';
import { server } from '../../mocks/server';
import { http, HttpResponse } from 'msw';
import { renderWithProviders } from '../../test/renderWithProviders';
import App from '../../App';
import { screen } from '@testing-library/react';
import type { Role } from '../../shared/types/auth';

function logInAs(role: Role) {
  useAuthStore.setState({
    token: 'test-token',
    user: {
      id: role === 'admin' ? 'u2' : 'u1',
      name: role === 'admin' ? 'Demo Admin' : 'Demo User',
      email: role === 'admin' ? 'admin@shop.test' : 'user@shop.test',
      role,
    },
  });
}

describe('access rules', () => {
  it('logs the user out when the API returns 401', async () => {
    logInAs('user');

    server.use(
      http.get('/api/products', () =>
        HttpResponse.json({ message: 'Unauthorized' }, { status: 401 }),
      ),
    );
    renderWithProviders(<App />, { route: '/shop' });

    expect(await screen.findByRole('link', { name: 'Login' })).toBeInTheDocument();
    expect(screen.queryByText('Demo User')).not.toBeInTheDocument();
  });

  it('guest is redirected from a private page to login', async () => {
    renderWithProviders(<App />, { route: '/profile' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument();
  });

  it('shows 403 to a user on an admin page', async () => {
    logInAs('user');

    renderWithProviders(<App />, { route: '/admin' });

    expect(await screen.findByRole('heading', { level: 1, name: 'No access' })).toBeInTheDocument();
  });

  it('opens the admin page to an admin', async () => {
    logInAs('admin');

    renderWithProviders(<App />, { route: '/admin' });

    expect(await screen.findByText('Logged in as Demo Admin')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'No access' })).not.toBeInTheDocument();
  });
});

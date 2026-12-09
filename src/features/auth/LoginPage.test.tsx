import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/renderWithProviders';
import App from '../../App';
import { screen, within } from '@testing-library/dom';

describe('LoginPage', () => {
  it('shows validation error for invalid input', async () => {
    const user = userEvent.setup();

    renderWithProviders(<App />, { route: '/login' });

    await user.click(screen.getByRole('button', { name: 'Log in' }));

    expect(screen.getByLabelText(/email/i)).toHaveAccessibleDescription(
      'Enter a valid email address',
    );
    expect(screen.getByLabelText(/password/i)).toHaveAccessibleDescription(
      'Password must be at least 8 characters',
    );
  });

  it('shows the user name in the header after logging in', async () => {
    const user = userEvent.setup();

    renderWithProviders(<App />, { route: '/login' });

    const header = screen.getByRole('banner');

    await user.type(screen.getByLabelText(/email/i), 'user@shop.test');
    await user.type(screen.getByLabelText(/password/i), 'user1234');

    await user.click(screen.getByRole('button', { name: 'Log in' }));

    expect(await within(header).findByText('Demo User')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Log out' })).toBeInTheDocument();
  });

  it('shows an error for a wrong password', async () => {
    const user = userEvent.setup();

    renderWithProviders(<App />, { route: '/login' });

    await user.type(screen.getByLabelText(/email/i), 'user@shop.test');
    await user.type(screen.getByLabelText(/password/i), 'wrong1234');

    await user.click(screen.getByRole('button', { name: 'Log in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Wrong email or password');
  });
});

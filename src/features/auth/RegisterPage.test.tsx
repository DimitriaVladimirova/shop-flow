import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/renderWithProviders';
import App from '../../App';
import { screen, within } from '@testing-library/dom';

describe('RegisterPage', () => {
  it('shows an error when the passwords do not match', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, { route: '/register' });

    await user.type(screen.getByLabelText(/full name/i), 'Ann');
    await user.type(screen.getByLabelText(/email/i), 'ann@shop.test');
    await user.type(screen.getByLabelText('Password *'), 'ann12345');
    await user.type(screen.getByLabelText('Confirm password *'), 'ann123456');
    await user.click(screen.getByRole('button', { name: 'Create account' }));

    expect(screen.getByLabelText('Confirm password *')).toHaveAccessibleDescription(
      'Passwords do not match',
    );
  });

  it('shows an error when email already exists', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, { route: '/register' });

    await user.type(screen.getByLabelText(/full name/i), 'Ann');
    await user.type(screen.getByLabelText(/email/i), 'user@shop.test');
    await user.type(screen.getByLabelText('Password *'), 'ann123456');
    await user.type(screen.getByLabelText('Confirm password *'), 'ann123456');
    await user.click(screen.getByRole('button', { name: 'Create account' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('This email is already registered');
  });

  it('shows the new user name in header after register', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, { route: '/register' });

    await user.type(screen.getByLabelText(/full name/i), 'Ann');
    await user.type(screen.getByLabelText(/email/i), 'ann@shop.test');
    await user.type(screen.getByLabelText('Password *'), 'ann123456');
    await user.type(screen.getByLabelText('Confirm password *'), 'ann123456');
    await user.click(screen.getByRole('button', { name: 'Create account' }));

    const header = screen.getByRole('banner');

    expect(await within(header).findByText('Ann')).toBeInTheDocument();
  });

  it('shows the hint for password', () => {
    renderWithProviders(<App />, { route: '/register' });

    expect(screen.getByLabelText('Password *')).toHaveAccessibleDescription(
      'At least 8 characters.',
    );
  });
});

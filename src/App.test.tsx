import { describe, expect, it } from 'vitest';
import { renderWithProviders } from './test/renderWithProviders';
import { screen } from '@testing-library/react';
import App from './App';
import userEvent from '@testing-library/user-event';

describe('App', () => {
  it('shows the shop page', async () => {
    renderWithProviders(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Shop' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Red Apples, 1 kg' })).toBeInTheDocument();
  });

  it('shows the 404 page for an unknown address', () => {
    renderWithProviders(<App />, { route: '/this-does-not-exist' });

    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  });

  it('shows only the products of a category', async () => {
    renderWithProviders(<App />, { route: '/c/dairy' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Dairy' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Butter, 200 g' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Red Apples, 1 kg' })).not.toBeInTheDocument();
  });

  it('shows the 404 page for an unknown category', async () => {
    renderWithProviders(<App />, { route: '/c/unicorns' });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeInTheDocument();
  });

  it('shows the 404 page for an unknown product', async () => {
    renderWithProviders(<App />, { route: '/p/unicorns' });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeInTheDocument();
  });

  it('shows the products matching a search from the URL', async () => {
    renderWithProviders(<App />, { route: '/shop?q=milk' });

    expect(await screen.findByRole('heading', { name: 'Whole Milk, 1 L' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Red Apples, 1 kg' })).not.toBeInTheDocument();
    expect(screen.getByLabelText('Search')).toHaveValue('milk');
  });

  it('sorts the products from the URL', async () => {
    renderWithProviders(<App />, { route: '/shop?sort=price_desc' });

    const headings = await screen.findAllByRole('heading', { level: 3 });

    expect(headings[0]).toHaveTextContent('Bluetooth Headphones');
  });

  it('offers to clear a search with no results', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, { route: '/shop?q=xyz' });

    const clearButton = await screen.findByRole('button', { name: 'Clear search' });
    await user.click(clearButton);

    expect(await screen.findByRole('heading', { name: 'Red Apples, 1 kg' })).toBeInTheDocument();
  });

  it('updates the cart badge when a product is added', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, { route: '/shop' });

    const addButtons = await screen.findAllByRole('button', { name: 'Add to cart' });

    expect(screen.getByRole('button', { name: 'Cart, 0 items' })).toBeInTheDocument();

    await user.click(addButtons[0]);

    expect(await screen.findByRole('button', { name: 'Cart, 1 item' })).toBeInTheDocument();
  });
});

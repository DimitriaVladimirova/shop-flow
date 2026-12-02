import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { OrderSummary } from './OrderSummary';

describe('OrderSummary', () => {
  it('shows the fee and the total includes it when its under threshold', () => {
    render(<OrderSummary itemCount={2} subtotal={2000} />);

    expect(screen.getByText('€3.99')).toBeInTheDocument();
    expect(screen.getByText('€23.99')).toBeInTheDocument();
    expect(screen.queryByText('Free')).not.toBeInTheDocument();
  });

  it('shows "Free" and the total equals subtotal when its above threshold', () => {
    render(<OrderSummary itemCount={2} subtotal={3500} />);

    expect(screen.getByText('Free')).toBeInTheDocument();
    expect(screen.getByText('Total').parentElement).toHaveTextContent('€35.00');
    expect(screen.queryByText('€3.99')).not.toBeInTheDocument();
  });

  it('uses the singular for one item', () => {
    render(<OrderSummary itemCount={1} subtotal={2000} />);

    expect(screen.getByText('Subtotal (1 item)')).toBeInTheDocument();
  });
});

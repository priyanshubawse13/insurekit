import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { StatusBadge } from './StatusBadge';

describe('StatusBadge', () => {
  test('renders children', () => {
    render(<StatusBadge status="success">Active</StatusBadge>);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  test('has role=status for accessibility', () => {
    render(<StatusBadge status="error">Failed</StatusBadge>);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  test('applies status class', () => {
    const { container } = render(<StatusBadge status="warning">Pending</StatusBadge>);
    expect(container.firstChild).toHaveClass('warning');
  });

  test('renders all status variants', () => {
    const statuses: Array<'success' | 'warning' | 'error' | 'info' | 'neutral'> =
      ['success', 'warning', 'error', 'info', 'neutral'];
    statuses.forEach((s) => {
      const { container } = render(<StatusBadge status={s}>{s}</StatusBadge>);
      expect(container.firstChild).toHaveClass(s);
    });
  });
});

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Alert } from './Alert';

describe('Alert', () => {
  test('renders children', () => {
    render(<Alert>Something happened</Alert>);
    expect(screen.getByText('Something happened')).toBeInTheDocument();
  });

  test('has role=alert', () => {
    render(<Alert>Notice</Alert>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  test('shows dismiss button when onDismiss provided', () => {
    render(<Alert onDismiss={() => {}}>Notice</Alert>);
    expect(screen.getByLabelText('Dismiss alert')).toBeInTheDocument();
  });

  test('calls onDismiss when dismiss clicked', () => {
    const onDismiss = jest.fn();
    render(<Alert onDismiss={onDismiss}>Notice</Alert>);
    fireEvent.click(screen.getByLabelText('Dismiss alert'));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  test('does not show dismiss button without onDismiss', () => {
    render(<Alert>Notice</Alert>);
    expect(screen.queryByLabelText('Dismiss alert')).not.toBeInTheDocument();
  });
});

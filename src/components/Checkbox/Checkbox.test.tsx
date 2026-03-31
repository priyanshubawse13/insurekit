import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  test('renders label', () => {
    render(<Checkbox label="Accept terms" />);
    expect(screen.getByLabelText('Accept terms')).toBeInTheDocument();
  });

  test('calls onChange when clicked', () => {
    const onChange = jest.fn();
    render(<Checkbox label="Check" onChange={onChange} />);
    fireEvent.click(screen.getByLabelText('Check'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  test('is disabled when disabled prop set', () => {
    render(<Checkbox label="Check" disabled />);
    expect(screen.getByLabelText('Check')).toBeDisabled();
  });

  test('sets aria-checked=mixed when indeterminate', () => {
    render(<Checkbox label="Check" indeterminate />);
    expect(screen.getByLabelText('Check')).toHaveAttribute('aria-checked', 'mixed');
  });
});

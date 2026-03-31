import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { FormInput } from './FormInput';

describe('FormInput', () => {
  test('renders label', () => {
    render(<FormInput label="Email" />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });

  test('shows error message', () => {
    render(<FormInput label="Email" error="Required field" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Required field');
  });

  test('sets aria-invalid when error exists', () => {
    render(<FormInput label="Email" error="Invalid" />);
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
  });

  test('does not show error when none', () => {
    render(<FormInput label="Email" />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('handles onChange', () => {
    const onChange = jest.fn();
    render(<FormInput label="Name" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'John' } });
    expect(onChange).toHaveBeenCalled();
  });

  test('associates label with input via htmlFor', () => {
    render(<FormInput label="Password" type="password" />);
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('type', 'password');
  });
});

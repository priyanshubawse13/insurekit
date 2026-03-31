import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Select } from './Select';

const options = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
];

describe('Select', () => {
  test('renders label', () => {
    render(<Select label="Category" options={options} />);
    expect(screen.getByLabelText('Category')).toBeInTheDocument();
  });

  test('renders all options', () => {
    render(<Select label="Category" options={options} />);
    expect(screen.getByText('Option A')).toBeInTheDocument();
    expect(screen.getByText('Option B')).toBeInTheDocument();
  });

  test('calls onChange on selection', () => {
    const onChange = jest.fn();
    render(<Select label="Cat" options={options} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Cat'), { target: { value: 'b' } });
    expect(onChange).toHaveBeenCalledWith('b');
  });

  test('shows error', () => {
    render(<Select label="Cat" options={options} error="Required" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Required');
  });
});

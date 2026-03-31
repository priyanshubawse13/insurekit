import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Card } from './Card';

describe('Card', () => {
  test('renders body content', () => {
    render(<Card>Card body</Card>);
    expect(screen.getByText('Card body')).toBeInTheDocument();
  });

  test('renders header when provided', () => {
    render(<Card header="Title">Body</Card>);
    expect(screen.getByText('Title')).toBeInTheDocument();
  });

  test('renders footer when provided', () => {
    render(<Card footer="Footer text">Body</Card>);
    expect(screen.getByText('Footer text')).toBeInTheDocument();
  });

  test('does not render header when not provided', () => {
    const { container } = render(<Card>Body</Card>);
    expect(container.querySelector('.header')).not.toBeInTheDocument();
  });
});

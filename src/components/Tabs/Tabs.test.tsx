import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Tabs } from './Tabs';

const tabs = [
  { id: 'a', label: 'Tab A', content: 'Content A' },
  { id: 'b', label: 'Tab B', content: 'Content B' },
];

describe('Tabs', () => {
  test('renders tab labels', () => {
    render(<Tabs tabs={tabs} />);
    expect(screen.getByText('Tab A')).toBeInTheDocument();
    expect(screen.getByText('Tab B')).toBeInTheDocument();
  });

  test('shows first tab content by default', () => {
    render(<Tabs tabs={tabs} />);
    expect(screen.getByText('Content A')).toBeInTheDocument();
  });

  test('switches tab on click', () => {
    render(<Tabs tabs={tabs} />);
    fireEvent.click(screen.getByText('Tab B'));
    expect(screen.getByText('Content B')).toBeInTheDocument();
  });

  test('has role=tablist', () => {
    render(<Tabs tabs={tabs} />);
    expect(screen.getByRole('tablist')).toBeInTheDocument();
  });

  test('marks active tab with aria-selected', () => {
    render(<Tabs tabs={tabs} />);
    expect(screen.getByText('Tab A')).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Tab B')).toHaveAttribute('aria-selected', 'false');
  });
});

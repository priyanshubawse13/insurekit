import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  test('does not show tooltip by default', () => {
    render(<Tooltip content="Tip"><button>Hover me</button></Tooltip>);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  test('shows tooltip on hover', () => {
    render(<Tooltip content="Helpful tip"><button>Hover</button></Tooltip>);
    fireEvent.mouseEnter(screen.getByText('Hover').parentElement!);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Helpful tip');
  });

  test('hides tooltip on mouse leave', () => {
    render(<Tooltip content="Tip"><button>Hover</button></Tooltip>);
    const wrapper = screen.getByText('Hover').parentElement!;
    fireEvent.mouseEnter(wrapper);
    fireEvent.mouseLeave(wrapper);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  test('shows tooltip on focus', () => {
    render(<Tooltip content="Focus tip"><button>Focus</button></Tooltip>);
    fireEvent.focus(screen.getByText('Focus').parentElement!);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });
});

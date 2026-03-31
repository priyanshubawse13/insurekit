import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { DataTable } from './DataTable';

const columns = [
  { key: 'name' as const, header: 'Name', sortable: true },
  { key: 'status' as const, header: 'Status' },
];
const data = [
  { name: 'Alice', status: 'Active' },
  { name: 'Bob', status: 'Inactive' },
  { name: 'Charlie', status: 'Active' },
];

describe('DataTable', () => {
  test('renders all rows', () => {
    render(<DataTable columns={columns} data={data} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByText('Charlie')).toBeInTheDocument();
  });

  test('renders column headers', () => {
    render(<DataTable columns={columns} data={data} />);
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  test('sorts when sortable header clicked', () => {
    render(<DataTable columns={columns} data={data} />);
    fireEvent.click(screen.getByText('Name'));
    const cells = screen.getAllByRole('cell');
    const names = cells.filter((_, i) => i % 2 === 0).map((c) => c.textContent);
    expect(names).toEqual(['Alice', 'Bob', 'Charlie']);
  });

  test('paginates when data exceeds pageSize', () => {
    const bigData = Array.from({ length: 15 }, (_, i) => ({ name: `User ${i}`, status: 'Active' }));
    render(<DataTable columns={columns} data={bigData} pageSize={10} />);
    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();
  });

  test('next page button works', () => {
    const bigData = Array.from({ length: 15 }, (_, i) => ({ name: `User ${i}`, status: 'Active' }));
    render(<DataTable columns={columns} data={bigData} pageSize={10} />);
    fireEvent.click(screen.getByLabelText('Next page'));
    expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
  });
});

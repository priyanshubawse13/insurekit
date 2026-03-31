import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Modal } from './Modal';

// jsdom doesn't support dialog.showModal, so we test the closed state
describe('Modal', () => {
  test('does not render when closed', () => {
    render(<Modal isOpen={false} onClose={() => {}}>Content</Modal>);
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });

  test('renders title when open', () => {
    render(<Modal isOpen={true} onClose={() => {}} title="My Dialog">Content</Modal>);
    expect(screen.getByText('My Dialog')).toBeInTheDocument();
  });

  test('renders children when open', () => {
    render(<Modal isOpen={true} onClose={() => {}} title="Test">Hello</Modal>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  test('has close button', () => {
    render(<Modal isOpen={true} onClose={() => {}}>Content</Modal>);
    expect(screen.getByLabelText('Close dialog')).toBeInTheDocument();
  });
});

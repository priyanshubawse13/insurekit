import React, { useEffect } from 'react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label={title || 'Dialog'}
      style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center',
        justifyContent: 'center', background: 'rgba(0,0,0,0.4)', zIndex: 50 }}>
      <div style={{ background: '#fff', borderRadius: 8, padding: 24, maxWidth: 500,
        width: '100%', position: 'relative' }}>
        {title && <h2 style={{ margin: '0 0 16px', fontSize: 18 }}>{title}</h2>}
        <div>{children}</div>
        <button onClick={onClose} aria-label="Close dialog"
          style={{ position: 'absolute', top: 12, right: 12, background: 'none',
            border: 'none', fontSize: 20, cursor: 'pointer' }}>&times;</button>
      </div>
    </div>
  );
};

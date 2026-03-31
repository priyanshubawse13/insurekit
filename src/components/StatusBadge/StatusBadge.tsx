import React from 'react';
import styles from './StatusBadge.module.scss';

export interface StatusBadgeProps {
  status: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  children: React.ReactNode;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, children }) => (
  <span className={`${styles.badge} ${styles[status]}`} role="status">
    {children}
  </span>
);

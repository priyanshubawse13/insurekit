import React from 'react';
import styles from './Alert.module.scss';

export interface AlertProps {
  variant?: 'success' | 'warning' | 'error' | 'info';
  children: React.ReactNode;
  onDismiss?: () => void;
}

export const Alert: React.FC<AlertProps> = ({ variant = 'info', children, onDismiss }) => (
  <div className={`${styles.alert} ${styles[variant]}`} role="alert">
    <div className={styles.content}>{children}</div>
    {onDismiss && (
      <button className={styles.dismiss} onClick={onDismiss} aria-label="Dismiss alert">
        &times;
      </button>
    )}
  </div>
);

import React, { useId } from 'react';
import styles from './FormInput.module.scss';

export interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const FormInput: React.FC<FormInputProps> = ({ label, error, className, ...props }) => {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      <input
        id={id}
        className={`${styles.input} ${error ? styles.error : ''} ${className || ''}`}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && <span id={errorId} className={styles.errorText} role="alert">{error}</span>}
    </div>
  );
};

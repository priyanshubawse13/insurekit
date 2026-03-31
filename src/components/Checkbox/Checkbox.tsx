import React, { useId, useRef, useEffect } from 'react';
import styles from './Checkbox.module.scss';

export interface CheckboxProps {
  label: string;
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label, checked = false, indeterminate = false, onChange, disabled = false,
}) => {
  const id = useId();
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <div className={styles.wrapper}>
      <input
        ref={ref}
        id={id}
        type="checkbox"
        className={styles.input}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        aria-checked={indeterminate ? 'mixed' : checked}
      />
      <label htmlFor={id} className={styles.label}>{label}</label>
    </div>
  );
};

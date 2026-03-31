import React, { useId } from 'react';

export interface SelectOption { value: string; label: string; }
export interface SelectProps {
  label: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  placeholder?: string;
}

export const Select: React.FC<SelectProps> = ({ label, options, value, onChange, error, placeholder }) => {
  const id = useId();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <label htmlFor={id} style={{ fontSize: 14, fontWeight: 500 }}>{label}</label>
      <select id={id} value={value || ''} onChange={(e) => onChange?.(e.target.value)}
        aria-invalid={!!error} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db' }}>
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {error && <span role="alert" style={{ fontSize: 12, color: '#dc2626' }}>{error}</span>}
    </div>
  );
};

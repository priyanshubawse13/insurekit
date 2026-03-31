import React, { useState } from 'react';

export interface TooltipProps { content: string; children: React.ReactNode; }

export const Tooltip: React.FC<TooltipProps> = ({ content, children }) => {
  const [visible, setVisible] = useState(false);
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)} onBlur={() => setVisible(false)}>
      {children}
      {visible && (
        <div role="tooltip" style={{
          position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)',
          background: '#111827', color: '#fff', padding: '4px 8px', borderRadius: 4,
          fontSize: 12, whiteSpace: 'nowrap', marginBottom: 4, zIndex: 10 }}>
          {content}
        </div>
      )}
    </div>
  );
};

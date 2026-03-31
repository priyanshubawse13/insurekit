import React, { useState } from 'react';

export interface TabItem { id: string; label: string; content: React.ReactNode; }
export interface TabsProps { tabs: TabItem[]; defaultTab?: string; }

export const Tabs: React.FC<TabsProps> = ({ tabs, defaultTab }) => {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id);
  const activeTab = tabs.find((t) => t.id === active);

  return (
    <div>
      <div role="tablist" style={{ display: 'flex', borderBottom: '2px solid #e5e7eb' }}>
        {tabs.map((tab) => (
          <button key={tab.id} role="tab" aria-selected={tab.id === active}
            onClick={() => setActive(tab.id)}
            style={{ padding: '8px 16px', border: 'none', background: 'none', cursor: 'pointer',
              borderBottom: tab.id === active ? '2px solid #2563eb' : '2px solid transparent',
              fontWeight: tab.id === active ? 600 : 400, color: tab.id === active ? '#2563eb' : '#6b7280' }}>
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" style={{ padding: 16 }}>
        {activeTab?.content}
      </div>
    </div>
  );
};

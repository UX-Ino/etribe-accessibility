import React from 'react';

export type TabItem = { key: string; label: string; content: React.ReactNode };
export type TabsProps = { items: TabItem[]; defaultActiveKey?: string; onChange?: (key: string) => void };

export default function Tabs({ items, defaultActiveKey, onChange }: TabsProps) {
  const [active, setActive] = React.useState(defaultActiveKey || items[0]?.key);
  const handle = (key: string) => {
    setActive(key);
    onChange?.(key);
  };
  return (
    <div className="component-tab" data-active={active}>
      <div className="tab-head">
        {items.map((it) => (
          <button
            key={it.key}
            type="button"
            className="tab-label"
            aria-selected={it.key === active}
            data-tab-value={it.key}
            onClick={() => handle(it.key)}
          >
            {it.label}
          </button>
        ))}
      </div>
      <div className="tab-body">
        {items.map((it) => (
          <div key={it.key} className={["tab-content", it.key === active ? 'show' : ''].join(' ')} data-tab-value={it.key}>
            <div className="content-inner">{it.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

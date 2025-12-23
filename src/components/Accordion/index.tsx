import React from 'react';

export type AccordionProps = { title: string; children: React.ReactNode; defaultOpen?: boolean };

export default function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="component-accordion">
      <div className="accordion-item" data-state={open ? 'open' : 'close'}>
        <button type="button" className="collapse-tit" onClick={() => setOpen((v) => !v)}>
          {title}
        </button>
        <div className="collapse-content">{children}</div>
      </div>
    </div>
  );
}

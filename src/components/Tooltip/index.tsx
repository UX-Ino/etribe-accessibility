import React from 'react';

export type TooltipProps = { content: React.ReactNode; children: React.ReactNode; position?: 'top' | 'right' | 'bottom' | 'left' };

export default function Tooltip({ content, children, position = 'bottom' }: TooltipProps) {
  const [show, setShow] = React.useState(false);
  const cid = React.useId();
  const containerId = `tooltip-container-${cid}`;
  return (
    <div
      className="component-tooltip"
      data-props-position={position}
      data-state={show ? 'open' : 'close'}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <div
        className="tooltip-trigger"
        aria-expanded={show}
        aria-controls={containerId}
        onClick={() => setShow((v) => !v)}
      >
        {children}
      </div>
      <div id={containerId} className={["tooltip-container", show ? 'show' : ''].join(' ')}>
        <p>{content}</p>
        <button type="button" className="btn-close" aria-label="Close" onClick={() => setShow(false)} />
      </div>
    </div>
  );
}

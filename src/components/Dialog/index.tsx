import React from 'react';
import gsap from 'gsap';

export type DialogProps = { open: boolean; title?: string; onClose?: () => void; children: React.ReactNode };

export default function Dialog({ open, title, onClose, children }: DialogProps) {
  const ref = React.useRef<HTMLDialogElement>(null);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (open) {
      if (!el.open) {
        el.showModal();

        // Animate in
        gsap.fromTo(el,
          { opacity: 0, scale: 0.95, y: '2%', display: 'block' },
          { duration: 0.15, opacity: 1, scale: 1, y: '0%', display: 'block', ease: 'power2.out' }
        );
      }
    } else {
      if (el.open) {
        // Animate out
        gsap.to(el, {
          duration: 0.15,
          opacity: 0,
          scale: 0.95,
          y: '2%',
          ease: 'power2.out',
          onComplete: () => {
            el.close();
            // Reset styles for next open
            gsap.set(el, { clearProps: 'all' });
          }
        });
      }
    }
  }, [open]);

  return (
    <dialog ref={ref} className="component-dialog" onClose={onClose}>
      {title ? <h3 className="dialog-tit" style={{ marginTop: 0 }}>{title}</h3> : null}
      <div className="dialog-content">{children}</div>
      <div className="btn-group" style={{ marginTop: 12, textAlign: 'right' }}>
        <button className="btn" onClick={() => onClose?.()}>
          <span className="btn-txt">Close</span>
        </button>
      </div>
    </dialog>
  );
}

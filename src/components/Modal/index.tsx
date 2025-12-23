import React from 'react';
import gsap from 'gsap';

export type ModalProps = { isOpen: boolean; title?: string; onClose?: () => void; children: React.ReactNode; variant?: 'default' | 'bottom' | 'full' };

export default function Modal({ isOpen, title, onClose, children, variant = 'default' }: ModalProps) {
  const modalRef = React.useRef<HTMLDivElement>(null);
  const dimmRef = React.useRef<HTMLDivElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = React.useState(isOpen);

  React.useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
    }
  }, [isOpen]);

  React.useLayoutEffect(() => {
    const modal = modalRef.current;
    const dimm = dimmRef.current;
    const container = containerRef.current;

    if (!modal || !dimm || !container) return;

    if (isOpen) {
      // Open animation
      document.documentElement.style.overflow = 'hidden'; // Scroll lock

      gsap.set(modal, { display: 'block' });
      gsap.to(dimm, { duration: 0.15, opacity: 1, display: 'block' });

      const fromVars: gsap.TweenVars = { display: 'flex', opacity: 0 };
      const toVars: gsap.TweenVars = { duration: 0.15, opacity: 1, ease: 'power2.out' };

      if (variant === 'bottom') {
        fromVars.y = '100%';
        toVars.y = '0%';
      }

      gsap.fromTo(container, fromVars, toVars);
    } else {
      // Close animation
      if (!shouldRender) return;

      gsap.to(dimm, {
        duration: 0.15,
        opacity: 0,
        onComplete: () => {
          gsap.set(dimm, { display: 'none' });
        }
      });

      const toVars: gsap.TweenVars = {
        duration: 0.15,
        opacity: 0,
        ease: 'power2.out',
        onComplete: () => {
          gsap.set(modal, { display: 'none' });
          document.documentElement.style.overflow = ''; // Unlock scroll
          setShouldRender(false);
        }
      };

      if (variant === 'bottom') {
        toVars.y = '100%';
      }

      gsap.to(container, toVars);
    }

    return () => {
      // Cleanup if unmounted abruptly
      // We only want to clear overflow if we are unmounting while open, 
      // but if we are just re-rendering, we might want to keep it?
      // Actually, if component unmounts, we should definitely unlock scroll.
      if (isOpen) {
        document.documentElement.style.overflow = '';
      }
    }
  }, [isOpen, variant, shouldRender]);

  if (!shouldRender) return null;

  const compClass = [
    'component-modal',
    variant === 'bottom' ? 'modal-bottom' : '',
    variant === 'full' ? 'modal-full' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={compClass} ref={modalRef}>
      <div className="modal-dimm" onClick={onClose} ref={dimmRef} style={{ opacity: 0, display: 'none' }} />
      <div className="modal-container" onClick={(e) => e.stopPropagation()} ref={containerRef} style={{ opacity: 0 }}>
        {variant === 'bottom' ? (
          <div className="modal-slide">
            <span className="slide-bar" />
          </div>
        ) : null}
        <div className="modal-header">{title ? <h3 className="modal-tit">{title}</h3> : null}</div>
        <div className="modal-content">
          {children}
          <div className="modal-info" />
        </div>
        <div className="btn-group">
          <button className="btn btn-close" onClick={onClose}>
            <span className="btn-txt">Close</span>
          </button>
        </div>
        <button className="modal-close" aria-label="Close" onClick={onClose} />
      </div>
    </div>
  );
}

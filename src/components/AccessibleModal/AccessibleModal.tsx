import React, { useEffect } from 'react';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface AccessibleModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Accessible Modal Component
 * 포커스 트랩, ARIA 속성, 키보드 접근성이 완벽하게 적용된 모달 컴포넌트
 */
export const AccessibleModal: React.FC<AccessibleModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  className = '',
}) => {
  const modalRef = useFocusTrap({ isActive: isOpen, onEscape: onClose });

  useEffect(() => {
    if (isOpen) {
      // 모달 열릴 때 body 스크롤 방지
      document.body.style.overflow = 'hidden';

      // 백그라운드에 inert 속성 부여 (보조기기가 백그라운드 무시)
      const mainContent = document.getElementById('main-content');
      if (mainContent) {
        mainContent.setAttribute('inert', '');
      }
    } else {
      // 모달 닫힐 때 복구
      document.body.style.overflow = '';

      const mainContent = document.getElementById('main-content');
      if (mainContent) {
        mainContent.removeAttribute('inert');
      }
    }

    return () => {
      document.body.style.overflow = '';
      const mainContent = document.getElementById('main-content');
      if (mainContent) {
        mainContent.removeAttribute('inert');
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={modalRef as React.RefObject<HTMLDivElement>}
        className={`modal ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__header">
          <h2 id="modal-title" className="modal__title">
            {title}
          </h2>
          <button
            className="modal__close"
            onClick={onClose}
            aria-label="모달 닫기"
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="modal__body">
          {children}
        </div>
      </div>
    </div>
  );
};

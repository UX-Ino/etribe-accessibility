import React from 'react';
import './Alert.scss';

export interface AlertProps {
  /**
   * 알림 타입
   */
  variant?: 'info' | 'success' | 'warning' | 'danger';
  /**
   * 제목
   */
  title?: string;
  /**
   * 내용
   */
  children: React.ReactNode;
  /**
   * 닫기 버튼 표시
   */
  closable?: boolean;
  /**
   * 닫기 이벤트 핸들러
   */
  onClose?: () => void;
  /**
   * 아이콘 표시
   */
  showIcon?: boolean;
  /**
   * 추가 CSS 클래스
   */
  className?: string;
}

const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  closable = false,
  onClose,
  showIcon = true,
  className = '',
}) => {
  const [visible, setVisible] = React.useState(true);

  const handleClose = () => {
    setVisible(false);
    onClose?.();
  };

  if (!visible) return null;

  const icons = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    danger: '❌',
  };

  const alertClasses = [
    'alert',
    `alert--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={alertClasses} role="alert">
      {showIcon && <span className="alert__icon">{icons[variant]}</span>}
      <div className="alert__content">
        {title && <div className="alert__title">{title}</div>}
        <div className="alert__message">{children}</div>
      </div>
      {closable && (
        <button className="alert__close" onClick={handleClose} aria-label="Close">
          ✕
        </button>
      )}
    </div>
  );
};

export default Alert;

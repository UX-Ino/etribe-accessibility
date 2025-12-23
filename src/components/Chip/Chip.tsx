import React from 'react';
import './Chip.scss';

export interface ChipProps {
  /**
   * 칩 라벨
   */
  label: string;
  /**
   * 색상
   */
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /**
   * 크기
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 삭제 가능 여부
   */
  deletable?: boolean;
  /**
   * 삭제 이벤트 핸들러
   */
  onDelete?: () => void;
  /**
   * 클릭 이벤트 핸들러
   */
  onClick?: () => void;
  /**
   * 아이콘
   */
  icon?: React.ReactNode;
  /**
   * 추가 CSS 클래스
   */
  className?: string;
}

const Chip: React.FC<ChipProps> = ({
  label,
  variant = 'default',
  size = 'md',
  deletable = false,
  onDelete,
  onClick,
  icon,
  className = '',
}) => {
  const chipClasses = [
    'chip',
    `chip--${variant}`,
    `chip--${size}`,
    onClick && 'chip--clickable',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.();
  };

  return (
    <div className={chipClasses} onClick={onClick}>
      {icon && <span className="chip__icon">{icon}</span>}
      <span className="chip__label">{label}</span>
      {deletable && (
        <button
          className="chip__delete"
          onClick={handleDelete}
          aria-label={`Remove ${label}`}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default Chip;

import React from 'react';
import './Badge.scss';

export interface BadgeProps {
  /**
   * 뱃지 내용
   */
  content?: string | number;
  /**
   * 뱃지 색상
   */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  /**
   * 뱃지 크기
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 점 형태로 표시
   */
  dot?: boolean;
  /**
   * 최대 표시 숫자 (초과 시 99+로 표시)
   */
  max?: number;
  /**
   * 뱃지가 붙을 자식 요소
   */
  children?: React.ReactNode;
  /**
   * 추가 CSS 클래스
   */
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  content,
  variant = 'primary',
  size = 'md',
  dot = false,
  max = 99,
  children,
  className = '',
}) => {
  const getDisplayContent = () => {
    if (dot) return null;
    if (typeof content === 'number' && content > max) {
      return `${max}+`;
    }
    return content;
  };

  const badgeClasses = [
    'badge',
    `badge--${variant}`,
    `badge--${size}`,
    dot && 'badge--dot',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (children) {
    return (
      <div className="badge-wrapper">
        {children}
        <span className={badgeClasses}>{getDisplayContent()}</span>
      </div>
    );
  }

  return <span className={badgeClasses}>{getDisplayContent()}</span>;
};

export default Badge;

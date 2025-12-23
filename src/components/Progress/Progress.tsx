import React from 'react';
import './Progress.scss';

export interface ProgressProps {
  /**
   * 진행률 (0-100)
   */
  value: number;
  /**
   * 최대값
   */
  max?: number;
  /**
   * 색상
   */
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /**
   * 크기
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 라벨 표시
   */
  showLabel?: boolean;
  /**
   * 애니메이션 효과
   */
  animated?: boolean;
  /**
   * 스트라이프 패턴
   */
  striped?: boolean;
  /**
   * 추가 CSS 클래스
   */
  className?: string;
}

const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = 'primary',
  size = 'md',
  showLabel = false,
  animated = false,
  striped = false,
  className = '',
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const progressClasses = [
    'progress',
    `progress--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const barClasses = [
    'progress__bar',
    `progress__bar--${variant}`,
    striped && 'progress__bar--striped',
    animated && 'progress__bar--animated',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={progressClasses}>
      <div
        className={barClasses}
        style={{ width: `${percentage}%` }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        {showLabel && <span className="progress__label">{Math.round(percentage)}%</span>}
      </div>
    </div>
  );
};

export default Progress;

import React from 'react';
import './Switch.scss';

export interface SwitchProps {
  /**
   * 체크 상태
   */
  checked?: boolean;
  /**
   * 기본 체크 상태
   */
  defaultChecked?: boolean;
  /**
   * 비활성화 여부
   */
  disabled?: boolean;
  /**
   * 크기
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 색상
   */
  variant?: 'primary' | 'success' | 'warning' | 'danger';
  /**
   * 변경 이벤트 핸들러
   */
  onChange?: (checked: boolean) => void;
  /**
   * 라벨
   */
  label?: string;
  /**
   * 추가 CSS 클래스
   */
  className?: string;
}

const Switch: React.FC<SwitchProps> = ({
  checked,
  defaultChecked = false,
  disabled = false,
  size = 'md',
  variant = 'primary',
  onChange,
  label,
  className = '',
}) => {
  const [isChecked, setIsChecked] = React.useState(defaultChecked);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;

    const newChecked = e.target.checked;
    if (checked === undefined) {
      setIsChecked(newChecked);
    }
    onChange?.(newChecked);
  };

  const currentChecked = checked !== undefined ? checked : isChecked;

  const switchClasses = [
    'switch',
    `switch--${size}`,
    `switch--${variant}`,
    disabled && 'switch--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const switchElement = (
    <label className={switchClasses}>
      <input
        type="checkbox"
        checked={currentChecked}
        onChange={handleChange}
        disabled={disabled}
        className="switch__input"
      />
      <span className="switch__slider"></span>
    </label>
  );

  if (label) {
    return (
      <div className="switch-wrapper">
        {switchElement}
        <span className="switch-label">{label}</span>
      </div>
    );
  }

  return switchElement;
};

export default Switch;

import React from 'react';
import './Avatar.scss';

export interface AvatarProps {
  /**
   * 이미지 URL
   */
  src?: string;
  /**
   * 대체 텍스트
   */
  alt?: string;
  /**
   * 이름 (이니셜 표시용)
   */
  name?: string;
  /**
   * 크기
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /**
   * 모양
   */
  shape?: 'circle' | 'square';
  /**
   * 색상
   */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  /**
   * 추가 CSS 클래스
   */
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  variant = 'primary',
  className = '',
}) => {
  const [imageError, setImageError] = React.useState(false);

  const getInitials = (name: string) => {
    const names = name.trim().split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const avatarClasses = [
    'avatar',
    `avatar--${size}`,
    `avatar--${shape}`,
    `avatar--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className={avatarClasses}>
      {src && !imageError ? (
        <img src={src} alt={alt || name} onError={handleImageError} className="avatar__image" />
      ) : name ? (
        <span className="avatar__initials">{getInitials(name)}</span>
      ) : (
        <span className="avatar__icon">👤</span>
      )}
    </div>
  );
};

export default Avatar;

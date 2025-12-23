import React from 'react';
import { useAccessibility } from '../../contexts/AccessibilityContext';

/**
 * Accessibility Toolbar Component
 * 고대비 모드 토글 및 글자 크기 조절 기능을 제공하는 툴바
 */
export const AccessibilityToolbar: React.FC = () => {
  const { isHighContrast, fontSize, toggleHighContrast, setFontSize } = useAccessibility();

  return (
    <div className="accessibility-toolbar" role="toolbar" aria-label="접근성 도구">
      <div className="accessibility-toolbar__container">
        {/* 고대비 모드 토글 */}
        <button
          className="accessibility-toolbar__button"
          onClick={toggleHighContrast}
          aria-pressed={isHighContrast}
          aria-label={isHighContrast ? '고대비 모드 끄기' : '고대비 모드 켜기'}
          title={isHighContrast ? '고대비 모드 끄기' : '고대비 모드 켜기'}
        >
          <span className="accessibility-toolbar__icon" aria-hidden="true">
            {isHighContrast ? '🌗' : '🌓'}
          </span>
          <span className="accessibility-toolbar__label">
            고대비 모드
          </span>
        </button>

        {/* 글자 크기 조절 버튼들 */}
        <div className="accessibility-toolbar__font-size" role="group" aria-label="글자 크기 조절">
          <button
            className={`accessibility-toolbar__button ${fontSize === 'normal' ? 'active' : ''}`}
            onClick={() => setFontSize('normal')}
            aria-pressed={fontSize === 'normal'}
            aria-label="기본 크기"
            title="기본 크기"
          >
            <span className="accessibility-toolbar__label">가</span>
          </button>
          <button
            className={`accessibility-toolbar__button ${fontSize === 'large' ? 'active' : ''}`}
            onClick={() => setFontSize('large')}
            aria-pressed={fontSize === 'large'}
            aria-label="큰 글자"
            title="큰 글자"
          >
            <span className="accessibility-toolbar__label accessibility-toolbar__label--large">가</span>
          </button>
          <button
            className={`accessibility-toolbar__button ${fontSize === 'xlarge' ? 'active' : ''}`}
            onClick={() => setFontSize('xlarge')}
            aria-pressed={fontSize === 'xlarge'}
            aria-label="매우 큰 글자"
            title="매우 큰 글자"
          >
            <span className="accessibility-toolbar__label accessibility-toolbar__label--xlarge">가</span>
          </button>
        </div>
      </div>
    </div>
  );
};

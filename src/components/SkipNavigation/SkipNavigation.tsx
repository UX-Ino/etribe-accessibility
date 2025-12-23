import React from 'react';

/**
 * Skip Navigation Component
 * 화면 상단에 '본문 바로가기' 링크를 제공하여 키보드 사용자가 네비게이션을 건너뛸 수 있게 합니다.
 * WCAG 2.4.1 (Bypass Blocks) 준수
 */
export const SkipNavigation: React.FC = () => {
  return (
    <a
      href="#main-content"
      className="skip-navigation"
      aria-label="본문 바로가기"
    >
      본문 바로가기
    </a>
  );
};

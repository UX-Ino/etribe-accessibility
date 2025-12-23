import { useEffect, useRef } from 'react';

interface UseFocusTrapOptions {
  isActive: boolean;
  onEscape?: () => void;
}

/**
 * Focus Trap Hook
 * 모달이나 대화상자 내에서 포커스를 가두고, Escape 키로 닫을 수 있게 합니다.
 * 
 * @param isActive - 포커스 트랩 활성화 여부
 * @param onEscape - Escape 키를 눌렀을 때 실행될 콜백
 */
export const useFocusTrap = ({ isActive, onEscape }: UseFocusTrapOptions) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const container = containerRef.current;

    // 현재 포커스된 요소를 저장
    previousFocusRef.current = document.activeElement as HTMLElement;

    // 포커스 가능한 요소들을 찾기
    const getFocusableElements = (): HTMLElement[] => {
      const selector = [
        'a[href]',
        'button:not([disabled])',
        'textarea:not([disabled])',
        'input:not([disabled])',
        'select:not([disabled])',
        '[tabindex]:not([tabindex="-1"])',
      ].join(', ');

      return Array.from(container.querySelectorAll(selector)) as HTMLElement[];
    };

    // 첫 번째 포커스 가능한 요소에 포커스
    const focusableElements = getFocusableElements();
    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }

    // Tab 키 핸들러
    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape 키 처리
      if (e.key === 'Escape' && onEscape) {
        onEscape();
        return;
      }

      // Tab 키 처리
      if (e.key === 'Tab') {
        const focusableElements = getFocusableElements();
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          // Shift + Tab: 역방향
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          // Tab: 정방향
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    container.addEventListener('keydown', handleKeyDown);

    // 정리 함수
    return () => {
      container.removeEventListener('keydown', handleKeyDown);

      // 이전 포커스 복구
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    };
  }, [isActive, onEscape]);

  return containerRef;
};

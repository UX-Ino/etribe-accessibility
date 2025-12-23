import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

type FontSize = 'normal' | 'large' | 'xlarge';

interface AccessibilityContextType {
  isHighContrast: boolean;
  fontSize: FontSize;
  toggleHighContrast: () => void;
  setFontSize: (size: FontSize) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

interface AccessibilityProviderProps {
  children: ReactNode;
}

export const AccessibilityProvider: React.FC<AccessibilityProviderProps> = ({ children }) => {
  const [isHighContrast, setIsHighContrast] = useState<boolean>(() => {
    const saved = localStorage.getItem('a11y-high-contrast');
    return saved === 'true';
  });

  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    const saved = localStorage.getItem('a11y-font-size');
    return (saved as FontSize) || 'normal';
  });

  useEffect(() => {
    // Apply high contrast mode to document
    if (isHighContrast) {
      document.documentElement.setAttribute('data-high-contrast', 'true');
    } else {
      document.documentElement.removeAttribute('data-high-contrast');
    }
    localStorage.setItem('a11y-high-contrast', String(isHighContrast));
  }, [isHighContrast]);

  useEffect(() => {
    // Apply font size to document
    document.documentElement.setAttribute('data-font-size', fontSize);
    localStorage.setItem('a11y-font-size', fontSize);
  }, [fontSize]);

  const toggleHighContrast = () => {
    setIsHighContrast(prev => !prev);
  };

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        isHighContrast,
        fontSize,
        toggleHighContrast,
        setFontSize,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = (): AccessibilityContextType => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};

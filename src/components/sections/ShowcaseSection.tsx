import React, { useState } from 'react';
import { codeExamples } from '../../data/accessibility-data';

/**
 * Showcase Section Component
 * Before/After 코드 비교를 보여주는 섹션
 */
export const ShowcaseSection: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowLeft' && index > 0) {
      setSelectedTab(index - 1);
    } else if (e.key === 'ArrowRight' && index < codeExamples.length - 1) {
      setSelectedTab(index + 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedTab(index);
    }
  };

  const currentExample = codeExamples[selectedTab];

  return (
    <section id="portfolio-section" className="showcase-section" aria-labelledby="showcase-title">
      <div className="showcase-section__container">
        <h2 id="showcase-title" className="showcase-section__title">
          접근성 개선 사례
        </h2>
        <p className="showcase-section__subtitle">
          실제 코드 개선 전후를 비교해보세요
        </p>

        {/* 탭 네비게이션 */}
        <div
          className="showcase-tabs"
          role="tablist"
          aria-label="코드 예제 선택"
        >
          {codeExamples.map((_, index) => (
            <button
              key={index}
              role="tab"
              aria-selected={selectedTab === index}
              aria-controls={`showcase-panel-${index}`}
              id={`showcase-tab-${index}`}
              className={`showcase-tab ${selectedTab === index ? 'active' : ''}`}
              onClick={() => setSelectedTab(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              tabIndex={selectedTab === index ? 0 : -1}
            >
              예제 {index + 1}
            </button>
          ))}
        </div>

        {/* 탭 패널 */}
        <div
          role="tabpanel"
          id={`showcase-panel-${selectedTab}`}
          aria-labelledby={`showcase-tab-${selectedTab}`}
          className="showcase-panel"
        >
          <p className="showcase-description">
            {currentExample.description}
          </p>

          <div className="showcase-comparison">
            {/* Before */}
            <div className="showcase-code-block">
              <h3 className="showcase-code-title showcase-code-title--before">
                개선 전 (Before)
              </h3>
              <pre className="showcase-code" aria-label="개선 전 코드">
                <code>{currentExample.before}</code>
              </pre>
            </div>

            {/* After */}
            <div className="showcase-code-block">
              <h3 className="showcase-code-title showcase-code-title--after">
                개선 후 (After)
              </h3>
              <pre className="showcase-code" aria-label="개선 후 코드">
                <code>{currentExample.after}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

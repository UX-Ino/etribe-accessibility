import React, { useState } from 'react';
import { checklistItems } from '../../data/accessibility-data';

/**
 * Checklist Section Component
 * 24개 검사 항목을 4대 원칙별로 아코디언 UI로 표시
 */
export const ChecklistSection: React.FC = () => {
  const [expandedPrinciple, setExpandedPrinciple] = useState<string | null>(null);

  const principles = ['인식의 용이성', '운용의 용이성', '이해의 용이성', '견고성'] as const;

  const togglePrinciple = (principle: string) => {
    setExpandedPrinciple(expandedPrinciple === principle ? null : principle);
  };

  const handleKeyDown = (e: React.KeyboardEvent, principle: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      togglePrinciple(principle);
    }
  };

  return (
    <section className="checklist-section" aria-labelledby="checklist-title">
      <div className="checklist-section__container">
        <h2 id="checklist-title" className="checklist-section__title">
          웹 접근성 검사 항목
        </h2>
        <p className="checklist-section__subtitle">
          KWCAG 2.2 기준 4대 원칙, 24개 검사 항목
        </p>

        <div className="checklist-accordion">
          {principles.map((principle) => {
            const items = checklistItems.filter((item) => item.principle === principle);
            const isExpanded = expandedPrinciple === principle;

            return (
              <div key={principle} className="checklist-item">
                <h3 className="checklist-item__header">
                  <button
                    className="checklist-item__button"
                    aria-expanded={isExpanded}
                    aria-controls={`checklist-panel-${principle}`}
                    id={`checklist-header-${principle}`}
                    onClick={() => togglePrinciple(principle)}
                    onKeyDown={(e) => handleKeyDown(e, principle)}
                  >
                    <span className="checklist-item__icon" aria-hidden="true">
                      {isExpanded ? '−' : '+'}
                    </span>
                    <span className="checklist-item__title">
                      {principle}
                    </span>
                    <span className="checklist-item__count" aria-label={`${items.length}개 항목`}>
                      ({items.length})
                    </span>
                  </button>
                </h3>

                {isExpanded && (
                  <div
                    id={`checklist-panel-${principle}`}
                    role="region"
                    aria-labelledby={`checklist-header-${principle}`}
                    className="checklist-item__panel"
                  >
                    <ul className="checklist-list">
                      {items.map((item) => (
                        <li key={item.id} className="checklist-list__item">
                          <div className="checklist-list__header">
                            <strong className="checklist-list__id">{item.id}</strong>
                            <h4 className="checklist-list__guideline">{item.guideline}</h4>
                          </div>
                          <p className="checklist-list__description">
                            {item.description}
                          </p>
                          <span className="checklist-list__reference">
                            참조: {item.wcagReference}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

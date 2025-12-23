import React, { useState } from 'react';
import { Award, Code, Eye, Check } from 'lucide-react';

const kwcagItems = [
  { id: 1, title: '단일 포인트 입력', description: '터치 및 포인터 입력 지원' },
  { id: 2, title: '레이블/네임 일치', description: '명확한 요소 식별' },
  { id: 3, title: '콘텐츠 명도 대비', description: '4.5:1 이상 대비율' },
  { id: 4, title: '키보드 접근성', description: '모든 기능 키보드 사용 가능' }
];

export const TechnicalSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'before' | 'after'>('before');

  return (
    <section id="technical-section" className="technical-section" aria-labelledby="technical-heading">
      <div className="technical-section__container">
        <div className="technical-section__header">
          <h2 id="technical-heading" className="technical-section__title">
            기술적 강점
          </h2>
          <p className="technical-section__description">
            단순 코딩이 아닌, 최신 표준을 준수하는 전문적인 웹 접근성 구현
          </p>
        </div>

        {/* KWCAG 2.2 Compliance */}
        <div className="tech-block">
          <div className="tech-block__header">
            <Award className="tech-block__icon" aria-hidden="true" size={32} />
            <h3 className="tech-block__title">KWCAG 2.2 대응</h3>
          </div>
          <p className="tech-block__description">
            최신 한국형 웹 콘텐츠 접근성 지침 2.2를 완벽하게 준수합니다.
          </p>

          <div className="kwcag-grid">
            {kwcagItems.map((item) => (
              <div key={item.id} className="kwcag-item">
                <div className="kwcag-item__header">
                  <Check className="kwcag-item__icon" aria-hidden="true" size={20} />
                  <h4 className="kwcag-item__title">{item.title}</h4>
                </div>
                <p className="kwcag-item__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testing Tools */}
        <div className="tech-block">
          <div className="tech-block__header">
            <Eye className="tech-block__icon" aria-hidden="true" size={32} />
            <h3 className="tech-block__title">검수 도구</h3>
          </div>
          <p className="tech-block__description">
            전문적인 도구를 활용한 철저한 접근성 검수 과정
          </p>

          <div className="tools-grid">
            <div className="tool-card">
              <div className="tool-card__name">SenseReader</div>
              <p className="tool-card__desc">국내 대표 스크린리더로 실제 사용자 경험 테스트</p>
            </div>
            <div className="tool-card">
              <div className="tool-card__name">NVDA</div>
              <p className="tool-card__desc">글로벌 표준 스크린리더 호환성 검증</p>
            </div>
            <div className="tool-card">
              <div className="tool-card__name">HeadingsMap</div>
              <p className="tool-card__desc">문서 구조 및 시맨틱 마크업 분석</p>
            </div>
          </div>
        </div>

        {/* Before & After Code Viewer */}
        <div className="tech-block">
          <div className="tech-block__header">
            <Code className="tech-block__icon" aria-hidden="true" size={32} />
            <h3 className="tech-block__title">Before & After 코드 비교</h3>
          </div>

          <p className="tech-block__description">
            접근성을 고려하지 않은 코드와 ARIA 속성이 적용된 시맨틱 마크업을 비교해보세요.
          </p>

          <div className="code-tabs">
            <div className="code-tabs__list" role="tablist" aria-label="코드 비교">
              <button
                className={`code-tab ${activeTab === 'before' ? 'active' : ''}`}
                onClick={() => setActiveTab('before')}
                role="tab"
                aria-selected={activeTab === 'before'}
                aria-controls="before-panel"
              >
                Before (개선 전)
              </button>
              <button
                className={`code-tab ${activeTab === 'after' ? 'active' : ''}`}
                onClick={() => setActiveTab('after')}
                role="tab"
                aria-selected={activeTab === 'after'}
                aria-controls="after-panel"
              >
                After (개선 후)
              </button>
            </div>

            <div className="code-panel-container">
              {activeTab === 'before' && (
                <div id="before-panel" role="tabpanel" className="code-panel">
                  <pre className="code-block">
                    <code>{`<div class="navigation">
  <div class="item" onclick="goHome()">
    홈
  </div>
  <div class="item" onclick="goAbout()">
    회사소개
  </div>
</div>`}</code>
                  </pre>
                  <div className="code-note error">
                    <strong>문제점:</strong> 시맨틱 HTML 미사용, 키보드 접근 불가, 스크린리더 미지원
                  </div>
                </div>
              )}

              {activeTab === 'after' && (
                <div id="after-panel" role="tabpanel" className="code-panel">
                  <pre className="code-block">
                    <code>{`<nav aria-label="주 메뉴">
  <ul role="list">
    <li><a href="/" aria-current="page">홈</a></li>
    <li><a href="/about">회사소개</a></li>
  </ul>
</nav>`}</code>
                  </pre>
                  <div className="code-note success">
                    <strong>개선사항:</strong> 시맨틱 HTML, 키보드 접근 가능, 명확한 ARIA 역할
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

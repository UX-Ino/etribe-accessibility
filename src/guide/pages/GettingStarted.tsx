import React from 'react';

export const GettingStarted: React.FC = () => {
  return (
    <div className="guide-page">
      <h1>React UI Component Guide 시작하기</h1>
      <p className="guide-intro">
        이 가이드는 재사용 가능한 React UI 컴포넌트들을 모아놓은 라이브러리입니다.
        각 컴포넌트의 사용법과 예제를 확인할 수 있습니다.
      </p>

      <section className="guide-section">
        <h2>📦 설치 방법</h2>
        <p>프로젝트는 Vite + React + TypeScript로 구성되어 있습니다.</p>
        <pre><code>npm install</code></pre>
      </section>

      <section className="guide-section">
        <h2>🚀 실행 방법</h2>
        <pre><code>npm run dev</code></pre>
      </section>

      <section className="guide-section">
        <h2>📚 컴포넌트 사용법</h2>
        <p>컴포넌트는 다음과 같이 import하여 사용할 수 있습니다:</p>
        <pre>
          <code>{`import { Button, Card, Input } from './components';

function App() {
  return (
    <div>
      <Button variant="primary">Click Me</Button>
      <Card>
        <h3>Card Title</h3>
        <p>Card content goes here.</p>
      </Card>
      <Input label="Email" placeholder="Enter your email" />
    </div>
  );
}`}</code></pre>
      </section>

      <section className="guide-section">
        <h2>🎨 디자인 시스템</h2>
        <p>모든 컴포넌트는 CSS 변수를 활용한 일관된 디자인 시스템을 따릅니다:</p>
        <ul>
          <li><strong>Color Palette:</strong> Primary, Neutral, Semantic colors</li>
          <li><strong>Spacing:</strong> xs, sm, md, lg, xl, 2xl</li>
          <li><strong>Typography:</strong> Inter 폰트 사용</li>
          <li><strong>Border Radius:</strong> sm, md, lg, xl, full</li>
          <li><strong>Shadows:</strong> sm, md, lg, xl</li>
        </ul>
      </section>

      <section className="guide-section">
        <h2>💡 특징</h2>
        <ul>
          <li>TypeScript 지원 - 완전한 타입 안정성</li>
          <li>접근성 - WAI-ARIA 가이드라인 준수</li>
          <li>반응형 디자인 - 모바일 친화적</li>
          <li>모던 스타일 - Glassmorphism, Gradients, Animations</li>
          <li>커스터마이징 - CSS 변수로 쉬운 테마 변경</li>
        </ul>
      </section>

      <section className="guide-section">
        <h2>🔍 탐색하기</h2>
        <p>왼쪽 사이드바에서 원하는 컴포넌트를 선택하여 상세 가이드를 확인하세요!</p>
      </section>
    </div>
  );
};

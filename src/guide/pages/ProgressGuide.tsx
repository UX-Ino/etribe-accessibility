import React, { useState } from 'react';
import { Progress, Button } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const ProgressGuide: React.FC = () => {
  const [progress, setProgress] = useState(30);

  return (
    <div className="guide-page">
      <h1>Progress 컴포넌트</h1>
      <p className="guide-intro">
        작업의 진행 상태를 시각적으로 표시하는 진행률 바 컴포넌트입니다.
      </p>

      {/* Props API */}
      <section className="guide-section">
        <h2>Props API</h2>
        <table className="props-table">
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>value</code></td>
              <td>number</td>
              <td>-</td>
              <td>현재 진행값 (필수)</td>
            </tr>
            <tr>
              <td><code>max</code></td>
              <td>number</td>
              <td>100</td>
              <td>최대값</td>
            </tr>
            <tr>
              <td><code>variant</code></td>
              <td>'primary' | 'success' | 'warning' | 'danger' | 'info'</td>
              <td>'primary'</td>
              <td>색상</td>
            </tr>
            <tr>
              <td><code>size</code></td>
              <td>'sm' | 'md' | 'lg'</td>
              <td>'md'</td>
              <td>크기</td>
            </tr>
            <tr>
              <td><code>showLabel</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>퍼센트 라벨 표시</td>
            </tr>
            <tr>
              <td><code>animated</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>애니메이션 효과</td>
            </tr>
            <tr>
              <td><code>striped</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>스트라이프 패턴</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="인터랙티브 예제"
        description="버튼으로 진행률을 조절해보세요."
        component={
          <div style={{ width: '100%' }}>
            <Progress value={progress} showLabel />
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
              <Button size="sm" onClick={() => setProgress(Math.max(0, progress - 10))}>
                -10
              </Button>
              <Button size="sm" onClick={() => setProgress(Math.min(100, progress + 10))}>
                +10
              </Button>
              <Button size="sm" onClick={() => setProgress(0)}>
                리셋
              </Button>
            </div>
          </div>
        }
        code={`const [progress, setProgress] = useState(30);

<Progress value={progress} showLabel />

<Button onClick={() => setProgress(progress + 10)}>
  +10
</Button>`}
      />

      <ComponentViewer
        title="색상 변형"
        description="다양한 색상의 진행률 바를 제공합니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Progress value={70} variant="primary" showLabel />
            <Progress value={100} variant="success" showLabel />
            <Progress value={50} variant="warning" showLabel />
            <Progress value={30} variant="danger" showLabel />
            <Progress value={85} variant="info" showLabel />
          </div>
        }
        code={`<Progress value={70} variant="primary" showLabel />
<Progress value={100} variant="success" showLabel />
<Progress value={50} variant="warning" showLabel />
<Progress value={30} variant="danger" showLabel />
<Progress value={85} variant="info" showLabel />`}
      />

      <ComponentViewer
        title="크기 변형"
        description="3가지 크기를 지원합니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Progress value={60} size="sm" />
            <Progress value={60} size="md" />
            <Progress value={60} size="lg" showLabel />
          </div>
        }
        code={`<Progress value={60} size="sm" />
<Progress value={60} size="md" />
<Progress value={60} size="lg" showLabel />`}
      />

      <ComponentViewer
        title="스트라이프 패턴"
        description="striped 속성으로 스트라이프 패턴을 추가할 수 있습니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Progress value={75} variant="primary" striped />
            <Progress value={60} variant="success" striped />
            <Progress value={45} variant="warning" striped />
          </div>
        }
        code={`<Progress value={75} variant="primary" striped />
<Progress value={60} variant="success" striped />
<Progress value={45} variant="warning" striped />`}
      />

      <ComponentViewer
        title="애니메이션 효과"
        description="animated와 striped를 함께 사용하면 움직이는 효과를 볼 수 있습니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Progress value={70} variant="primary" striped animated showLabel />
            <Progress value={100} variant="success" striped animated showLabel />
            <Progress value={50} variant="warning" striped animated showLabel />
          </div>
        }
        code={`<Progress value={70} variant="primary" striped animated showLabel />
<Progress value={100} variant="success" striped animated showLabel />
<Progress value={50} variant="warning" striped animated showLabel />`}
      />
    </div>
  );
};

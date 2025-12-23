import React from 'react';
import { Badge, Button } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const BadgeGuide: React.FC = () => {
  return (
    <div className="guide-page">
      <h1>Badge 컴포넌트</h1>
      <p className="guide-intro">
        알림 개수, 상태 등을 표시하는 뱃지 컴포넌트입니다. 아이콘이나 텍스트 위에 작은 표시를 추가할 수 있습니다.
      </p>

      {/* Interactive Playground */}
      <InteractiveComponentViewer
        title="Badge Playground"
        description="Props를 조정하면서 실시간으로 뱃지의 변화를 확인하세요."
        component={(props) => (
          <Badge {...props} content={props.content || 5}>
            <Button>메시지</Button>
          </Badge>
        )}
        propControls={[
          {
            name: 'variant',
            type: 'select',
            defaultValue: 'primary',
            options: [
              { value: 'primary', label: 'Primary' },
              { value: 'secondary', label: 'Secondary' },
              { value: 'success', label: 'Success' },
              { value: 'warning', label: 'Warning' },
              { value: 'danger', label: 'Danger' },
              { value: 'info', label: 'Info' },
            ],
            description: '뱃지 색상',
          },
          {
            name: 'size',
            type: 'select',
            defaultValue: 'md',
            options: [
              { value: 'sm', label: 'Small' },
              { value: 'md', label: 'Medium' },
              { value: 'lg', label: 'Large' },
            ],
            description: '크기',
          },
          {
            name: 'content',
            type: 'text',
            defaultValue: '5',
            description: '뱃지 내용',
          },
          {
            name: 'dot',
            type: 'boolean',
            defaultValue: false,
            description: '점 형태로 표시',
          },
        ]}
        notes={[
          'content를 숫자로 설정하면 max 값을 초과할 때 "99+"로 표시됩니다',
          'dot을 true로 설정하면 작은 점 형태로 표시됩니다',
        ]}
      />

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
              <td><code>content</code></td>
              <td>string | number</td>
              <td>-</td>
              <td>뱃지 내용</td>
            </tr>
            <tr>
              <td><code>variant</code></td>
              <td>'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'</td>
              <td>'primary'</td>
              <td>뱃지 색상</td>
            </tr>
            <tr>
              <td><code>size</code></td>
              <td>'sm' | 'md' | 'lg'</td>
              <td>'md'</td>
              <td>크기</td>
            </tr>
            <tr>
              <td><code>dot</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>점 형태로 표시</td>
            </tr>
            <tr>
              <td><code>max</code></td>
              <td>number</td>
              <td>99</td>
              <td>최대 표시 숫자</td>
            </tr>
            <tr>
              <td><code>children</code></td>
              <td>ReactNode</td>
              <td>-</td>
              <td>뱃지가 붙을 자식 요소</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 색상 변형"
        description="다양한 색상의 뱃지를 제공합니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Badge content={5} variant="primary">
              <Button>Primary</Button>
            </Badge>
            <Badge content={10} variant="success">
              <Button variant="primary">Success</Button>
            </Badge>
            <Badge content={3} variant="warning">
              <Button variant="ghost">Warning</Button>
            </Badge>
            <Badge content={99} variant="danger">
              <Button variant="danger">Danger</Button>
            </Badge>
            <Badge content={7} variant="info">
              <Button>Info</Button>
            </Badge>
          </div>
        }
        code={`<Badge content={5} variant="primary">
  <Button>Primary</Button>
</Badge>

<Badge content={10} variant="success">
  <Button variant="success">Success</Button>
</Badge>

<Badge content={3} variant="warning">
  <Button variant="warning">Warning</Button>
</Badge>`}
      />

      <ComponentViewer
        title="크기 변형"
        description="3가지 크기를 지원합니다."
        component={
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Badge content={5} size="sm">
              <Button size="sm">Small</Button>
            </Badge>
            <Badge content={10} size="md">
              <Button>Medium</Button>
            </Badge>
            <Badge content={99} size="lg">
              <Button size="lg">Large</Button>
            </Badge>
          </div>
        }
        code={`<Badge content={5} size="sm">
  <Button size="sm">Small</Button>
</Badge>

<Badge content={10} size="md">
  <Button>Medium</Button>
</Badge>

<Badge content={99} size="lg">
  <Button size="lg">Large</Button>
</Badge>`}
      />

      <ComponentViewer
        title="점 형태 뱃지"
        description="dot 속성을 사용하면 작은 점 형태로 표시됩니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Badge dot variant="danger">
              <Button>알림</Button>
            </Badge>
            <Badge dot variant="success">
              <Button>온라인</Button>
            </Badge>
            <Badge dot variant="warning">
              <Button>대기중</Button>
            </Badge>
          </div>
        }
        code={`<Badge dot variant="danger">
  <Button>알림</Button>
</Badge>

<Badge dot variant="success">
  <Button>온라인</Button>
</Badge>`}
      />

      <ComponentViewer
        title="최대값 설정"
        description="max 속성으로 최대 표시 숫자를 설정할 수 있습니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Badge content={99}>
              <Button>99 이하</Button>
            </Badge>
            <Badge content={100}>
              <Button>99+ 표시</Button>
            </Badge>
            <Badge content={1000} max={999}>
              <Button>999+ 표시</Button>
            </Badge>
          </div>
        }
        code={`<Badge content={99}>
  <Button>99 이하</Button>
</Badge>

<Badge content={100}>
  <Button>99+ 표시</Button>
</Badge>

<Badge content={1000} max={999}>
  <Button>999+ 표시</Button>
</Badge>`}
      />

      <ComponentViewer
        title="독립 사용"
        description="자식 요소 없이 단독으로도 사용할 수 있습니다."
        component={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Badge content="신규" variant="danger" />
            <Badge content="할인" variant="warning" />
            <Badge content="인기" variant="success" />
            <Badge content="HOT" variant="primary" />
          </div>
        }
        code={`<Badge content="신규" variant="danger" />
<Badge content="할인" variant="warning" />
<Badge content="인기" variant="success" />
<Badge content="HOT" variant="primary" />`}
      />
    </div>
  );
};

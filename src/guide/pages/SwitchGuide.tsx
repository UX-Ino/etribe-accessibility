import React, { useState } from 'react';
import { Switch } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const SwitchGuide: React.FC = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="guide-page">
      <h1>Switch 컴포넌트</h1>
      <p className="guide-intro">
        켜기/끄기 상태를 전환하는 토글 스위치 컴포넌트입니다. 설정이나 옵션을 활성화/비활성화할 때 사용합니다.
      </p>

      {/* Interactive Playground */}
      <InteractiveComponentViewer
        title="Switch Playground"
        description="Props를 조정하면서 실시간으로 스위치의 변화를 확인하세요."
        component={(props) => (
          <Switch {...props} label={props.label || '알림 받기'} />
        )}
        propControls={[
          {
            name: 'variant',
            type: 'select',
            defaultValue: 'primary',
            options: [
              { value: 'primary', label: 'Primary' },
              { value: 'success', label: 'Success' },
              { value: 'warning', label: 'Warning' },
              { value: 'danger', label: 'Danger' },
            ],
            description: '색상',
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
            name: 'label',
            type: 'text',
            defaultValue: '알림 받기',
            description: '라벨',
          },
          {
            name: 'disabled',
            type: 'boolean',
            defaultValue: false,
            description: '비활성화',
          },
        ]}
        notes={[
          'checked 속성을 제어하여 제어 컴포넌트로 사용할 수 있습니다',
          'defaultChecked로 초기 상태를 설정할 수 있습니다',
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
              <td><code>checked</code></td>
              <td>boolean</td>
              <td>-</td>
              <td>체크 상태 (제어 컴포넌트)</td>
            </tr>
            <tr>
              <td><code>defaultChecked</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>기본 체크 상태</td>
            </tr>
            <tr>
              <td><code>disabled</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>비활성화 여부</td>
            </tr>
            <tr>
              <td><code>size</code></td>
              <td>'sm' | 'md' | 'lg'</td>
              <td>'md'</td>
              <td>크기</td>
            </tr>
            <tr>
              <td><code>variant</code></td>
              <td>'primary' | 'success' | 'warning' | 'danger'</td>
              <td>'primary'</td>
              <td>색상</td>
            </tr>
            <tr>
              <td><code>onChange</code></td>
              <td>(checked: boolean) =&gt; void</td>
              <td>-</td>
              <td>변경 이벤트 핸들러</td>
            </tr>
            <tr>
              <td><code>label</code></td>
              <td>string</td>
              <td>-</td>
              <td>라벨</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="제어 컴포넌트로 사용하는 예제입니다."
        component={
          <div>
            <Switch
              checked={checked}
              onChange={setChecked}
              label="알림 받기"
            />
            <p style={{ marginTop: '1rem', color: '#666' }}>
              현재 상태: {checked ? '켜짐' : '꺼짐'}
            </p>
          </div>
        }
        code={`const [checked, setChecked] = useState(false);

<Switch
  checked={checked}
  onChange={setChecked}
  label="알림 받기"
/>

<p>현재 상태: {checked ? '켜짐' : '꺼짐'}</p>`}
      />

      <ComponentViewer
        title="색상 변형"
        description="다양한 색상의 스위치를 제공합니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Switch defaultChecked variant="primary" label="Primary" />
            <Switch defaultChecked variant="success" label="Success" />
            <Switch defaultChecked variant="warning" label="Warning" />
            <Switch defaultChecked variant="danger" label="Danger" />
          </div>
        }
        code={`<Switch defaultChecked variant="primary" label="Primary" />
<Switch defaultChecked variant="success" label="Success" />
<Switch defaultChecked variant="warning" label="Warning" />
<Switch defaultChecked variant="danger" label="Danger" />`}
      />

      <ComponentViewer
        title="크기 변형"
        description="3가지 크기를 지원합니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Switch defaultChecked size="sm" label="Small" />
            <Switch defaultChecked size="md" label="Medium" />
            <Switch defaultChecked size="lg" label="Large" />
          </div>
        }
        code={`<Switch defaultChecked size="sm" label="Small" />
<Switch defaultChecked size="md" label="Medium" />
<Switch defaultChecked size="lg" label="Large" />`}
      />

      <ComponentViewer
        title="비활성화 상태"
        description="disabled 속성으로 스위치를 비활성화할 수 있습니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Switch disabled label="비활성화 (꺼짐)" />
            <Switch disabled defaultChecked label="비활성화 (켜짐)" />
          </div>
        }
        code={`<Switch disabled label="비활성화 (꺼짐)" />
<Switch disabled defaultChecked label="비활성화 (켜짐)" />`}
      />

      <ComponentViewer
        title="라벨 없이 사용"
        description="라벨 없이 스위치만 표시할 수 있습니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Switch defaultChecked />
            <Switch defaultChecked variant="success" />
            <Switch defaultChecked variant="danger" />
          </div>
        }
        code={`<Switch defaultChecked />
<Switch defaultChecked variant="success" />
<Switch defaultChecked variant="danger" />`}
      />
    </div>
  );
};

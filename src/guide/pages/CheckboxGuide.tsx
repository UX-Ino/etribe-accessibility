import React, { useState } from 'react';
import { Checkbox } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const CheckboxGuide: React.FC = () => {
  const [checked, setChecked] = useState(false);
  const [multipleChecked, setMultipleChecked] = useState<string[]>([]);

  const handleMultipleChange = (value: string) => {
    setMultipleChecked((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  return (
    <div className="guide-page">
      <h1>Checkbox 컴포넌트</h1>
      <p className="guide-intro">
        사용자가 여러 옵션 중 하나 이상을 선택할 수 있는 체크박스 컴포넌트입니다.
      </p>

      <InteractiveComponentViewer
        title="Checkbox Playground"
        description="Props를 조정하면서 체크박스의 변화를 확인하세요."
        component={(props) => (
          <Checkbox {...props} />
        )}
        propControls={[
          {
            name: 'label',
            type: 'text',
            defaultValue: 'Checkbox Label',
            description: '레이블',
          },
          {
            name: 'checked',
            type: 'boolean',
            defaultValue: false,
            description: '체크 상태',
          },
          {
            name: 'disabled',
            type: 'boolean',
            defaultValue: false,
            description: '비활성화',
          },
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
              <td><code>label</code></td>
              <td>string</td>
              <td>-</td>
              <td>체크박스 레이블</td>
            </tr>
            <tr>
              <td><code>checked</code></td>
              <td>boolean</td>
              <td>-</td>
              <td>체크 상태</td>
            </tr>
            <tr>
              <td><code>disabled</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>비활성화 상태</td>
            </tr>
            <tr>
              <td><code>onChange</code></td>
              <td>function</td>
              <td>-</td>
              <td>변경 이벤트 핸들러</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="레이블과 함께 사용하는 기본 체크박스입니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Checkbox label="기본 체크박스" />
            <Checkbox label="체크된 상태" defaultChecked />
            <Checkbox label="비활성화" disabled />
            <Checkbox label="체크된 비활성화" defaultChecked disabled />
          </div>
        }
        code={`<Checkbox label="기본 체크박스" />
<Checkbox label="체크된 상태" defaultChecked />
<Checkbox label="비활성화" disabled />
<Checkbox label="체크된 비활성화" defaultChecked disabled />`}
      />

      <ComponentViewer
        title="제어 컴포넌트 (Controlled)"
        description="상태를 직접 관리하는 제어 컴포넌트 예제입니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Checkbox
              label={`체크박스 (현재: ${checked ? '선택됨' : '선택 안됨'})`}
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />
            <button onClick={() => setChecked(!checked)}>
              토글 버튼
            </button>
          </div>
        }
        code={`const [checked, setChecked] = useState(false);

<Checkbox
  label={\`체크박스 (현재: \${checked ? '선택됨' : '선택 안됨'})\`}
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>
<button onClick={() => setChecked(!checked)}>
  토글 버튼
</button>`}
      />

      <ComponentViewer
        title="다중 선택"
        description="여러 개의 체크박스를 사용한 다중 선택 예제입니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Checkbox
              label="React"
              checked={multipleChecked.includes('react')}
              onChange={() => handleMultipleChange('react')}
            />
            <Checkbox
              label="Vue"
              checked={multipleChecked.includes('vue')}
              onChange={() => handleMultipleChange('vue')}
            />
            <Checkbox
              label="Angular"
              checked={multipleChecked.includes('angular')}
              onChange={() => handleMultipleChange('angular')}
            />
            <p>선택된 항목: {multipleChecked.join(', ') || '없음'}</p>
          </div>
        }
        code={`const [multipleChecked, setMultipleChecked] = useState<string[]>([]);

const handleMultipleChange = (value: string) => {
  setMultipleChecked((prev) =>
    prev.includes(value) 
      ? prev.filter((v) => v !== value) 
      : [...prev, value]
  );
};

<Checkbox
  label="React"
  checked={multipleChecked.includes('react')}
  onChange={() => handleMultipleChange('react')}
/>
<Checkbox
  label="Vue"
  checked={multipleChecked.includes('vue')}
  onChange={() => handleMultipleChange('vue')}
/>`}
      />
    </div>
  );
};

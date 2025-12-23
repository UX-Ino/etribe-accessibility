import React, { useState } from 'react';
import { Radio } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const RadioGuide: React.FC = () => {
  const [selected, setSelected] = useState('option1');
  const [size, setSize] = useState('medium');

  return (
    <div className="guide-page">
      <h1>Radio 컴포넌트</h1>
      <p className="guide-intro">
        사용자가 여러 옵션 중 하나만 선택할 수 있는 라디오 버튼 컴포넌트입니다.
      </p>

      <InteractiveComponentViewer
        title="Radio Playground"
        description="Props를 조정하면서 라디오 버튼의 변화를 확인하세요."
        component={(props) => (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Radio {...props} value="1" name="playground-radio" />
            <Radio {...props} value="2" name="playground-radio" label="Option 2" />
          </div>
        )}
        propControls={[
          {
            name: 'label',
            type: 'text',
            defaultValue: 'Radio Label',
            description: '레이블 (첫 번째 항목)',
          },
          {
            name: 'disabled',
            type: 'boolean',
            defaultValue: false,
            description: '비활성화',
          },
          {
            name: 'checked',
            type: 'boolean',
            defaultValue: false,
            description: '체크 상태 (첫 번째 항목)',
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
              <td>라디오 버튼 레이블</td>
            </tr>
            <tr>
              <td><code>name</code></td>
              <td>string</td>
              <td>-</td>
              <td>라디오 그룹 이름 (필수)</td>
            </tr>
            <tr>
              <td><code>value</code></td>
              <td>string</td>
              <td>-</td>
              <td>라디오 버튼 값</td>
            </tr>
            <tr>
              <td><code>checked</code></td>
              <td>boolean</td>
              <td>-</td>
              <td>선택 상태</td>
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
        description="같은 name을 가진 라디오 버튼들은 하나의 그룹을 형성합니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Radio name="basic" label="옵션 1" value="1" defaultChecked />
            <Radio name="basic" label="옵션 2" value="2" />
            <Radio name="basic" label="옵션 3" value="3" />
            <Radio name="basic" label="비활성화" value="4" disabled />
          </div>
        }
        code={`<Radio name="basic" label="옵션 1" value="1" defaultChecked />
<Radio name="basic" label="옵션 2" value="2" />
<Radio name="basic" label="옵션 3" value="3" />
<Radio name="basic" label="비활성화" value="4" disabled />`}
      />

      <ComponentViewer
        title="제어 컴포넌트 (Controlled)"
        description="상태를 직접 관리하는 제어 컴포넌트 예제입니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Radio
              name="controlled"
              label="옵션 1"
              value="option1"
              checked={selected === 'option1'}
              onChange={(e) => setSelected(e.target.value)}
            />
            <Radio
              name="controlled"
              label="옵션 2"
              value="option2"
              checked={selected === 'option2'}
              onChange={(e) => setSelected(e.target.value)}
            />
            <Radio
              name="controlled"
              label="옵션 3"
              value="option3"
              checked={selected === 'option3'}
              onChange={(e) => setSelected(e.target.value)}
            />
            <p>선택된 값: {selected}</p>
          </div>
        }
        code={`const [selected, setSelected] = useState('option1');

<Radio
  name="controlled"
  label="옵션 1"
  value="option1"
  checked={selected === 'option1'}
  onChange={(e) => setSelected(e.target.value)}
/>
<Radio
  name="controlled"
  label="옵션 2"
  value="option2"
  checked={selected === 'option2'}
  onChange={(e) => setSelected(e.target.value)}
/>
<p>선택된 값: {selected}</p>`}
      />

      <ComponentViewer
        title="실용 예제 - 사이즈 선택"
        description="상품 사이즈 선택과 같은 실제 사용 사례입니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4>사이즈를 선택하세요:</h4>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <Radio
                name="size"
                label="Small"
                value="small"
                checked={size === 'small'}
                onChange={(e) => setSize(e.target.value)}
              />
              <Radio
                name="size"
                label="Medium"
                value="medium"
                checked={size === 'medium'}
                onChange={(e) => setSize(e.target.value)}
              />
              <Radio
                name="size"
                label="Large"
                value="large"
                checked={size === 'large'}
                onChange={(e) => setSize(e.target.value)}
              />
            </div>
            <p style={{ marginTop: '1rem', padding: '1rem', background: '#f3f4f6', borderRadius: '0.5rem' }}>
              선택한 사이즈: <strong>{size.toUpperCase()}</strong>
            </p>
          </div>
        }
        code={`const [size, setSize] = useState('medium');

<Radio
  name="size"
  label="Small"
  value="small"
  checked={size === 'small'}
  onChange={(e) => setSize(e.target.value)}
/>
<Radio
  name="size"
  label="Medium"
  value="medium"
  checked={size === 'medium'}
  onChange={(e) => setSize(e.target.value)}
/>
<Radio
  name="size"
  label="Large"
  value="large"
  checked={size === 'large'}
  onChange={(e) => setSize(e.target.value)}
/>`}
      />
    </div>
  );
};

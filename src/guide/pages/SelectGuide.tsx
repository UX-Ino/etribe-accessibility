import React, { useState } from 'react';
import { Select } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const SelectGuide: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState('kr');
  const [selectedFruit, setSelectedFruit] = useState('apple');

  const countryOptions = [
    { label: '대한민국', value: 'kr' },
    { label: '미국', value: 'us' },
    { label: '일본', value: 'jp' },
    { label: '중국', value: 'cn' },
  ];

  const fruitOptions = [
    { label: '사과', value: 'apple' },
    { label: '바나나', value: 'banana' },
    { label: '오렌지', value: 'orange' },
    { label: '포도', value: 'grape' },
    { label: '딸기', value: 'strawberry' },
  ];

  return (
    <div className="guide-page">
      <h1>Select 컴포넌트</h1>
      <p className="guide-intro">
        드롭다운 목록에서 옵션을 선택할 수 있는 셀렉트 박스 컴포넌트입니다.
      </p>

      <InteractiveComponentViewer
        title="Select Playground"
        description="Props를 조정하면서 셀렉트 박스의 변화를 확인하세요."
        component={(props) => (
          <div style={{ maxWidth: '300px' }}>
            <Select
              {...props}
              options={countryOptions}
              defaultValue="kr"
            />
          </div>
        )}
        propControls={[
          {
            name: 'variant',
            type: 'select',
            defaultValue: 'native',
            options: [
              { value: 'native', label: 'Native' },
              { value: 'custom', label: 'Custom' },
            ],
            description: '셀렉트 스타일',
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
              <td><code>options</code></td>
              <td>SelectOption[]</td>
              <td>-</td>
              <td>선택 옵션 배열 (필수)</td>
            </tr>
            <tr>
              <td><code>value</code></td>
              <td>string</td>
              <td>-</td>
              <td>선택된 값</td>
            </tr>
            <tr>
              <td><code>onChange</code></td>
              <td>function</td>
              <td>-</td>
              <td>변경 이벤트 핸들러</td>
            </tr>
            <tr>
              <td><code>disabled</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>비활성화 상태</td>
            </tr>
            <tr>
              <td><code>className</code></td>
              <td>string</td>
              <td>-</td>
              <td>추가 CSS 클래스</td>
            </tr>
          </tbody>
        </table>
        <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
          <strong>SelectOption 타입:</strong> <code>{`{ label: string; value: string }`}</code>
        </p>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="옵션 배열을 전달하여 셀렉트 박스를 생성합니다."
        component={
          <div style={{ maxWidth: '300px' }}>
            <Select
              options={countryOptions}
              defaultValue="kr"
            />
          </div>
        }
        code={`const countryOptions = [
  { label: '대한민국', value: 'kr' },
  { label: '미국', value: 'us' },
  { label: '일본', value: 'jp' },
  { label: '중국', value: 'cn' },
];

<Select
  options={countryOptions}
  defaultValue="kr"
/>`}
      />

      <ComponentViewer
        title="제어 컴포넌트 (Controlled)"
        description="상태를 직접 관리하는 제어 컴포넌트 예제입니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '300px' }}>
            <Select
              options={fruitOptions}
              value={selectedFruit}
              onChange={(value) => setSelectedFruit(value)}
            />
            <p style={{ padding: '1rem', background: '#f3f4f6', borderRadius: '0.5rem' }}>
              선택한 과일: <strong>{fruitOptions.find(f => f.value === selectedFruit)?.label}</strong>
            </p>
          </div>
        }
        code={`const [selectedFruit, setSelectedFruit] = useState('apple');

const fruitOptions = [
  { label: '사과', value: 'apple' },
  { label: '바나나', value: 'banana' },
  { label: '오렌지', value: 'orange' },
];

<Select
  options={fruitOptions}
  value={selectedFruit}
  onChange={(value) => setSelectedFruit(value)}
/>
<p>선택한 과일: {fruitOptions.find(f => f.value === selectedFruit)?.label}</p>`}
      />

      <ComponentViewer
        title="비활성화 상태"
        description="disabled 속성으로 셀렉트 박스를 비활성화할 수 있습니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '300px' }}>
            <Select
              options={countryOptions}
              defaultValue="kr"
              disabled
            />
          </div>
        }
        code={`<Select
  options={countryOptions}
  defaultValue="kr"
  disabled
/>`}
      />

      <ComponentViewer
        title="실용 예제 - 국가 선택"
        description="국가 선택 폼의 실제 사용 사례입니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                국가를 선택하세요
              </label>
              <Select
                options={countryOptions}
                value={selectedCountry}
                onChange={(value) => setSelectedCountry(value)}
              />
            </div>
            <div style={{ padding: '1rem', background: '#eff6ff', borderRadius: '0.5rem', border: '1px solid #bfdbfe' }}>
              <p style={{ margin: 0 }}>
                선택한 국가: <strong>{countryOptions.find(c => c.value === selectedCountry)?.label}</strong>
              </p>
              <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.875rem', color: '#6b7280' }}>
                국가 코드: {selectedCountry.toUpperCase()}
              </p>
            </div>
          </div>
        }
        code={`const [selectedCountry, setSelectedCountry] = useState('kr');

const countryOptions = [
  { label: '대한민국', value: 'kr' },
  { label: '미국', value: 'us' },
  { label: '일본', value: 'jp' },
  { label: '중국', value: 'cn' },
];

<div>
  <label>국가를 선택하세요</label>
  <Select
    options={countryOptions}
    value={selectedCountry}
    onChange={(value) => setSelectedCountry(value)}
  />
</div>
<p>선택한 국가: {countryOptions.find(c => c.value === selectedCountry)?.label}</p>`}
      />
    </div>
  );
};

import React, { useState } from 'react';
import { Tabs } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const TabsGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tab1');

  const basicTabs = [
    { key: 'tab1', label: '탭 1', content: <p>첫 번째 탭의 내용입니다.</p> },
    { key: 'tab2', label: '탭 2', content: <p>두 번째 탭의 내용입니다.</p> },
    { key: 'tab3', label: '탭 3', content: <p>세 번째 탭의 내용입니다.</p> },
  ];

  const productTabs = [
    {
      key: 'description',
      label: '상품 설명',
      content: (
        <div>
          <h4>제품 상세 정보</h4>
          <p>이 제품은 최고급 소재로 만들어진 프리미엄 상품입니다.</p>
          <ul>
            <li>고품질 소재 사용</li>
            <li>내구성이 뛰어남</li>
            <li>세련된 디자인</li>
          </ul>
        </div>
      ),
    },
    {
      key: 'specs',
      label: '제품 사양',
      content: (
        <div>
          <h4>기술 사양</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '0.5rem', fontWeight: 600 }}>크기</td>
                <td style={{ padding: '0.5rem' }}>300 x 200 x 100 mm</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '0.5rem', fontWeight: 600 }}>무게</td>
                <td style={{ padding: '0.5rem' }}>1.5 kg</td>
              </tr>
              <tr>
                <td style={{ padding: '0.5rem', fontWeight: 600 }}>재질</td>
                <td style={{ padding: '0.5rem' }}>알루미늄 합금</td>
              </tr>
            </tbody>
          </table>
        </div>
      ),
    },
    {
      key: 'reviews',
      label: '리뷰',
      content: (
        <div>
          <h4>고객 리뷰</h4>
          <p>⭐⭐⭐⭐⭐ 5.0 / 5.0 (128개의 리뷰)</p>
          <p style={{ marginTop: '1rem', fontStyle: 'italic', color: '#6b7280' }}>
            "정말 만족스러운 제품입니다. 추천합니다!"
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="guide-page">
      <h1>Tabs 컴포넌트</h1>
      <p className="guide-intro">
        여러 콘텐츠를 탭으로 구분하여 표시하는 탭 컴포넌트입니다. 공간을 효율적으로 사용하면서 관련 정보를 그룹화할 수 있습니다.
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
              <td><code>items</code></td>
              <td>TabItem[]</td>
              <td>-</td>
              <td>탭 아이템 배열 (필수)</td>
            </tr>
            <tr>
              <td><code>defaultActiveKey</code></td>
              <td>string</td>
              <td>첫 번째 탭</td>
              <td>초기 활성 탭 키</td>
            </tr>
            <tr>
              <td><code>onChange</code></td>
              <td>function</td>
              <td>-</td>
              <td>탭 변경 이벤트 핸들러</td>
            </tr>
          </tbody>
        </table>
        <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
          <strong>TabItem 타입:</strong> <code>{`{ key: string; label: string; content: ReactNode }`}</code>
        </p>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="items 배열을 전달하여 탭을 생성합니다."
        component={<Tabs items={basicTabs} />}
        code={`const tabs = [
  { key: 'tab1', label: '탭 1', content: <p>첫 번째 탭의 내용입니다.</p> },
  { key: 'tab2', label: '탭 2', content: <p>두 번째 탭의 내용입니다.</p> },
  { key: 'tab3', label: '탭 3', content: <p>세 번째 탭의 내용입니다.</p> },
];

<Tabs items={tabs} />`}
      />

      <ComponentViewer
        title="기본 활성 탭 설정"
        description="defaultActiveKey로 초기에 활성화될 탭을 지정할 수 있습니다."
        component={<Tabs items={basicTabs} defaultActiveKey="tab2" />}
        code={`<Tabs items={tabs} defaultActiveKey="tab2" />`}
      />

      <ComponentViewer
        title="제어 컴포넌트 (Controlled)"
        description="onChange 핸들러로 탭 변경을 감지할 수 있습니다."
        component={
          <div>
            <Tabs items={basicTabs} onChange={(key) => setActiveTab(key)} />
            <p style={{ marginTop: '1rem', padding: '1rem', background: '#f3f4f6', borderRadius: '0.5rem' }}>
              현재 활성 탭: <strong>{activeTab}</strong>
            </p>
          </div>
        }
        code={`const [activeTab, setActiveTab] = useState('tab1');

<Tabs 
  items={tabs} 
  onChange={(key) => setActiveTab(key)} 
/>
<p>현재 활성 탭: {activeTab}</p>`}
      />

      <ComponentViewer
        title="실용 예제 - 상품 상세 페이지"
        description="상품 상세 페이지에서 사용하는 실제 사용 사례입니다."
        component={<Tabs items={productTabs} />}
        code={`const productTabs = [
  {
    key: 'description',
    label: '상품 설명',
    content: (
      <div>
        <h4>제품 상세 정보</h4>
        <p>이 제품은 최고급 소재로 만들어진 프리미엄 상품입니다.</p>
        <ul>
          <li>고품질 소재 사용</li>
          <li>내구성이 뛰어남</li>
          <li>세련된 디자인</li>
        </ul>
      </div>
    ),
  },
  {
    key: 'specs',
    label: '제품 사양',
    content: (
      <div>
        <h4>기술 사양</h4>
        <table>
          <tr><td>크기</td><td>300 x 200 x 100 mm</td></tr>
          <tr><td>무게</td><td>1.5 kg</td></tr>
        </table>
      </div>
    ),
  },
  {
    key: 'reviews',
    label: '리뷰',
    content: (
      <div>
        <h4>고객 리뷰</h4>
        <p>⭐⭐⭐⭐⭐ 5.0 / 5.0</p>
      </div>
    ),
  },
];

<Tabs items={productTabs} />`}
      />
    </div>
  );
};

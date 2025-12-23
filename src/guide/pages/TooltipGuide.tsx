import React from 'react';
import { Tooltip, Button } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const TooltipGuide: React.FC = () => {
  return (
    <div className="guide-page">
      <h1>Tooltip 컴포넌트</h1>
      <p className="guide-intro">
        요소에 마우스를 올리거나 클릭했을 때 추가 정보를 표시하는 툴팁 컴포넌트입니다.
      </p>

      <section className="guide-section">
        <h2>사용 가이드</h2>
        <ul>
          <li>툴팁은 간단한 보조 정보를 제공할 때 사용합니다</li>
          <li>긴 설명이나 복잡한 내용은 모달이나 별도 페이지를 사용하는 것이 좋습니다</li>
          <li>터치 디바이스에서는 클릭으로도 툴팁을 표시할 수 있습니다</li>
          <li>툴팁 내용은 간결하고 명확하게 작성해야 합니다</li>
        </ul>
      </section>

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
              <td>ReactNode</td>
              <td>-</td>
              <td>툴팁에 표시될 내용 (필수)</td>
            </tr>
            <tr>
              <td><code>children</code></td>
              <td>ReactNode</td>
              <td>-</td>
              <td>툴팁이 적용될 요소 (필수)</td>
            </tr>
            <tr>
              <td><code>position</code></td>
              <td>'top' | 'right' | 'bottom' | 'left'</td>
              <td>'bottom'</td>
              <td>툴팁 표시 위치</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="마우스를 올리거나 클릭하면 툴팁이 표시됩니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', padding: '2rem' }}>
            <Tooltip content="이것은 툴팁입니다">
              <Button>마우스를 올려보세요</Button>
            </Tooltip>
          </div>
        }
        code={`<Tooltip content="이것은 툴팁입니다">
  <Button>마우스를 올려보세요</Button>
</Tooltip>`}
      />

      <ComponentViewer
        title="위치 설정 (Position)"
        description="position 속성으로 툴팁이 표시될 위치를 지정할 수 있습니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', padding: '3rem', flexWrap: 'wrap' }}>
            <Tooltip content="위쪽 툴팁" position="top">
              <Button>Top</Button>
            </Tooltip>
            <Tooltip content="오른쪽 툴팁" position="right">
              <Button>Right</Button>
            </Tooltip>
            <Tooltip content="아래쪽 툴팁" position="bottom">
              <Button>Bottom</Button>
            </Tooltip>
            <Tooltip content="왼쪽 툴팁" position="left">
              <Button>Left</Button>
            </Tooltip>
          </div>
        }
        code={`<Tooltip content="위쪽 툴팁" position="top">
  <Button>Top</Button>
</Tooltip>
<Tooltip content="오른쪽 툴팁" position="right">
  <Button>Right</Button>
</Tooltip>
<Tooltip content="아래쪽 툴팁" position="bottom">
  <Button>Bottom</Button>
</Tooltip>
<Tooltip content="왼쪽 툴팁" position="left">
  <Button>Left</Button>
</Tooltip>`}
      />

      <ComponentViewer
        title="텍스트 요소에 적용"
        description="버튼뿐만 아니라 다양한 요소에 툴팁을 적용할 수 있습니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '2rem' }}>
            <p>
              <Tooltip content="이것은 강조된 텍스트입니다">
                <strong style={{ cursor: 'pointer', textDecoration: 'underline' }}>
                  이 텍스트
                </strong>
              </Tooltip>
              에 마우스를 올려보세요.
            </p>
            <p>
              <Tooltip content="도움말 아이콘입니다" position="right">
                <span style={{ cursor: 'help', fontSize: '1.5rem' }}>ℹ️</span>
              </Tooltip>
              {' '}아이콘에도 툴팁을 적용할 수 있습니다.
            </p>
          </div>
        }
        code={`<Tooltip content="이것은 강조된 텍스트입니다">
  <strong>이 텍스트</strong>
</Tooltip>

<Tooltip content="도움말 아이콘입니다" position="right">
  <span>ℹ️</span>
</Tooltip>`}
      />

      <ComponentViewer
        title="실용 예제 - 도움말"
        description="폼 필드에 도움말을 제공하는 실제 사용 사례입니다."
        component={
          <div style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                사용자 이름
                <Tooltip content="4-20자의 영문, 숫자, 언더스코어만 사용 가능합니다" position="right">
                  <span style={{ cursor: 'help', color: '#6b7280' }}>ⓘ</span>
                </Tooltip>
              </label>
              <input
                type="text"
                placeholder="username"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                }}
              />
            </div>
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                비밀번호
                <Tooltip content="최소 8자 이상, 영문, 숫자, 특수문자를 포함해야 합니다" position="right">
                  <span style={{ cursor: 'help', color: '#6b7280' }}>ⓘ</span>
                </Tooltip>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                }}
              />
            </div>
          </div>
        }
        code={`<label>
  사용자 이름
  <Tooltip content="4-20자의 영문, 숫자, 언더스코어만 사용 가능합니다" position="right">
    <span>ⓘ</span>
  </Tooltip>
</label>
<input type="text" placeholder="username" />

<label>
  비밀번호
  <Tooltip content="최소 8자 이상, 영문, 숫자, 특수문자를 포함해야 합니다" position="right">
    <span>ⓘ</span>
  </Tooltip>
</label>
<input type="password" placeholder="••••••••" />`}
      />


    </div>
  );
};

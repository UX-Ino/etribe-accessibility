import React, { useState } from 'react';
import { Chip } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const ChipGuide: React.FC = () => {
  const [tags, setTags] = useState(['React', 'TypeScript', 'UI Library']);

  const handleDelete = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  return (
    <div className="guide-page">
      <h1>Chip 컴포넌트</h1>
      <p className="guide-intro">
        태그, 필터, 선택된 항목 등을 표시하는 칩 컴포넌트입니다.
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
              <td><code>label</code></td>
              <td>string</td>
              <td>-</td>
              <td>칩 라벨 (필수)</td>
            </tr>
            <tr>
              <td><code>variant</code></td>
              <td>'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'</td>
              <td>'default'</td>
              <td>색상</td>
            </tr>
            <tr>
              <td><code>size</code></td>
              <td>'sm' | 'md' | 'lg'</td>
              <td>'md'</td>
              <td>크기</td>
            </tr>
            <tr>
              <td><code>deletable</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>삭제 가능 여부</td>
            </tr>
            <tr>
              <td><code>onDelete</code></td>
              <td>() =&gt; void</td>
              <td>-</td>
              <td>삭제 이벤트 핸들러</td>
            </tr>
            <tr>
              <td><code>onClick</code></td>
              <td>() =&gt; void</td>
              <td>-</td>
              <td>클릭 이벤트 핸들러</td>
            </tr>
            <tr>
              <td><code>icon</code></td>
              <td>ReactNode</td>
              <td>-</td>
              <td>아이콘</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="다양한 색상의 칩을 제공합니다."
        component={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Chip label="Default" variant="default" />
            <Chip label="Primary" variant="primary" />
            <Chip label="Success" variant="success" />
            <Chip label="Warning" variant="warning" />
            <Chip label="Danger" variant="danger" />
            <Chip label="Info" variant="info" />
          </div>
        }
        code={`<Chip label="Default" variant="default" />
<Chip label="Primary" variant="primary" />
<Chip label="Success" variant="success" />
<Chip label="Warning" variant="warning" />
<Chip label="Danger" variant="danger" />
<Chip label="Info" variant="info" />`}
      />

      <ComponentViewer
        title="크기 변형"
        description="3가지 크기를 지원합니다."
        component={
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <Chip label="Small" size="sm" variant="primary" />
            <Chip label="Medium" size="md" variant="primary" />
            <Chip label="Large" size="lg" variant="primary" />
          </div>
        }
        code={`<Chip label="Small" size="sm" variant="primary" />
<Chip label="Medium" size="md" variant="primary" />
<Chip label="Large" size="lg" variant="primary" />`}
      />

      <ComponentViewer
        title="삭제 가능한 칩"
        description="deletable 속성으로 삭제 버튼을 추가할 수 있습니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {tags.map(tag => (
                <Chip
                  key={tag}
                  label={tag}
                  variant="primary"
                  deletable
                  onDelete={() => handleDelete(tag)}
                />
              ))}
            </div>
            <p style={{ color: '#666', fontSize: '14px' }}>
              칩을 클릭하여 삭제할 수 있습니다. 삭제된 항목: {3 - tags.length}개
            </p>
          </div>
        }
        code={`const [tags, setTags] = useState(['React', 'TypeScript', 'UI Library']);

const handleDelete = (tag: string) => {
  setTags(tags.filter(t => t !== tag));
};

{tags.map(tag => (
  <Chip
    key={tag}
    label={tag}
    variant="primary"
    deletable
    onDelete={() => handleDelete(tag)}
  />
))}`}
      />

      <ComponentViewer
        title="클릭 가능한 칩"
        description="onClick 핸들러를 추가하면 클릭 시 효과가 적용됩니다."
        component={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Chip
              label="클릭 가능"
              variant="primary"
              onClick={() => alert('클릭!')}
            />
            <Chip
              label="필터: 전체"
              variant="success"
              onClick={() => alert('필터 변경')}
            />
            <Chip
              label="카테고리"
              variant="info"
              onClick={() => alert('카테고리 선택')}
            />
          </div>
        }
        code={`<Chip 
  label="클릭 가능" 
  variant="primary" 
  onClick={() => alert('클릭!')}
/>

<Chip 
  label="필터: 전체" 
  variant="success" 
  onClick={() => alert('필터 변경')}
/>`}
      />

      <ComponentViewer
        title="아이콘이 있는 칩"
        description="icon 속성으로 아이콘을 추가할 수 있습니다."
        component={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Chip label="좋아요" icon="❤️" variant="danger" />
            <Chip label="즐겨찾기" icon="⭐" variant="warning" />
            <Chip label="공유" icon="📤" variant="info" />
            <Chip label="다운로드" icon="⬇️" variant="success" />
          </div>
        }
        code={`<Chip label="좋아요" icon="❤️" variant="danger" />
<Chip label="즐겨찾기" icon="⭐" variant="warning" />
<Chip label="공유" icon="📤" variant="info" />
<Chip label="다운로드" icon="⬇️" variant="success" />`}
      />

      <ComponentViewer
        title="실제 사용 예제"
        description="태그 시스템이나 필터에서 사용하는 예제입니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <h4 style={{ marginTop: 0, marginBottom: '0.5rem', fontSize: '14px' }}>기술 스택</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <Chip label="React" variant="primary" size="sm" />
                <Chip label="TypeScript" variant="primary" size="sm" />
                <Chip label="Sass" variant="primary" size="sm" />
                <Chip label="Vite" variant="primary" size="sm" />
              </div>
            </div>
            <div>
              <h4 style={{ marginTop: 0, marginBottom: '0.5rem', fontSize: '14px' }}>상태</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <Chip label="진행중" variant="warning" icon="🔄" size="sm" />
                <Chip label="완료" variant="success" icon="✓" size="sm" />
                <Chip label="보류" variant="default" icon="⏸️" size="sm" />
              </div>
            </div>
          </div>
        }
        code={`<div>
  <h4>기술 스택</h4>
  <Chip label="React" variant="primary" size="sm" />
  <Chip label="TypeScript" variant="primary" size="sm" />
  <Chip label="Sass" variant="primary" size="sm" />
</div>

<div>
  <h4>상태</h4>
  <Chip label="진행중" variant="warning" icon="🔄" size="sm" />
  <Chip label="완료" variant="success" icon="✓" size="sm" />
</div>`}
      />
    </div>
  );
};

import React from 'react';
import { Avatar } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const AvatarGuide: React.FC = () => {
  return (
    <div className="guide-page">
      <h1>Avatar 컴포넌트</h1>
      <p className="guide-intro">
        사용자 프로필 이미지나 이니셜을 표시하는 아바타 컴포넌트입니다.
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
              <td><code>src</code></td>
              <td>string</td>
              <td>-</td>
              <td>이미지 URL</td>
            </tr>
            <tr>
              <td><code>alt</code></td>
              <td>string</td>
              <td>-</td>
              <td>대체 텍스트</td>
            </tr>
            <tr>
              <td><code>name</code></td>
              <td>string</td>
              <td>-</td>
              <td>이름 (이니셜 표시용)</td>
            </tr>
            <tr>
              <td><code>size</code></td>
              <td>'xs' | 'sm' | 'md' | 'lg' | 'xl'</td>
              <td>'md'</td>
              <td>크기</td>
            </tr>
            <tr>
              <td><code>shape</code></td>
              <td>'circle' | 'square'</td>
              <td>'circle'</td>
              <td>모양</td>
            </tr>
            <tr>
              <td><code>variant</code></td>
              <td>'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'</td>
              <td>'primary'</td>
              <td>색상</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="크기 변형"
        description="5가지 크기를 지원합니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Avatar name="김철수" size="xs" />
            <Avatar name="이영희" size="sm" />
            <Avatar name="박민수" size="md" />
            <Avatar name="최지은" size="lg" />
            <Avatar name="정우진" size="xl" />
          </div>
        }
        code={`<Avatar name="김철수" size="xs" />
<Avatar name="이영희" size="sm" />
<Avatar name="박민수" size="md" />
<Avatar name="최지은" size="lg" />
<Avatar name="정우진" size="xl" />`}
      />

      <ComponentViewer
        title="색상 변형"
        description="다양한 색상의 아바타를 제공합니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Avatar name="Primary User" variant="primary" />
            <Avatar name="Secondary User" variant="secondary" />
            <Avatar name="Success User" variant="success" />
            <Avatar name="Warning User" variant="warning" />
            <Avatar name="Danger User" variant="danger" />
            <Avatar name="Info User" variant="info" />
          </div>
        }
        code={`<Avatar name="Primary User" variant="primary" />
<Avatar name="Secondary User" variant="secondary" />
<Avatar name="Success User" variant="success" />
<Avatar name="Warning User" variant="warning" />
<Avatar name="Danger User" variant="danger" />
<Avatar name="Info User" variant="info" />`}
      />

      <ComponentViewer
        title="모양 변형"
        description="원형과 사각형 모양을 지원합니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Avatar name="Circle User" shape="circle" size="lg" />
            <Avatar name="Square User" shape="square" size="lg" />
          </div>
        }
        code={`<Avatar name="Circle User" shape="circle" size="lg" />
<Avatar name="Square User" shape="square" size="lg" />`}
      />

      <ComponentViewer
        title="이니셜 표시"
        description="name 속성을 사용하면 자동으로 이니셜을 생성합니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Avatar name="김철수" />
            <Avatar name="Lee Young Hee" />
            <Avatar name="박민수" variant="success" />
            <Avatar name="Choi Jieun" variant="warning" />
          </div>
        }
        code={`<Avatar name="김철수" />
<Avatar name="Lee Young Hee" />
<Avatar name="박민수" variant="success" />
<Avatar name="Choi Jieun" variant="warning" />`}
      />

      <ComponentViewer
        title="이미지로 사용"
        description="src 속성으로 이미지를 표시할 수 있습니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Avatar
              src="https://i.pravatar.cc/150?img=1"
              alt="User 1"
              size="lg"
            />
            <Avatar
              src="https://i.pravatar.cc/150?img=2"
              alt="User 2"
              size="lg"
            />
            <Avatar
              src="https://i.pravatar.cc/150?img=3"
              alt="User 3"
              size="lg"
              shape="square"
            />
          </div>
        }
        code={`<Avatar 
  src="https://example.com/avatar.jpg" 
  alt="User Name" 
  size="lg"
/>`}
      />

      <ComponentViewer
        title="아이콘 폴백"
        description="이미지도 이름도 없으면 기본 아이콘이 표시됩니다."
        component={
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Avatar size="sm" />
            <Avatar size="md" variant="success" />
            <Avatar size="lg" variant="warning" />
          </div>
        }
        code={`<Avatar size="sm" />
<Avatar size="md" variant="success" />
<Avatar size="lg" variant="warning" />`}
      />
    </div>
  );
};

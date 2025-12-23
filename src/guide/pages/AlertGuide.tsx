import React from 'react';
import { Alert } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const AlertGuide: React.FC = () => {
  return (
    <div className="guide-page">
      <h1>Alert 컴포넌트</h1>
      <p className="guide-intro">
        중요한 정보나 메시지를 사용자에게 알리는 알림 컴포넌트입니다.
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
              <td><code>variant</code></td>
              <td>'info' | 'success' | 'warning' | 'danger'</td>
              <td>'info'</td>
              <td>알림 타입</td>
            </tr>
            <tr>
              <td><code>title</code></td>
              <td>string</td>
              <td>-</td>
              <td>제목</td>
            </tr>
            <tr>
              <td><code>children</code></td>
              <td>ReactNode</td>
              <td>-</td>
              <td>내용 (필수)</td>
            </tr>
            <tr>
              <td><code>closable</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>닫기 버튼 표시</td>
            </tr>
            <tr>
              <td><code>onClose</code></td>
              <td>() =&gt; void</td>
              <td>-</td>
              <td>닫기 이벤트 핸들러</td>
            </tr>
            <tr>
              <td><code>showIcon</code></td>
              <td>boolean</td>
              <td>true</td>
              <td>아이콘 표시</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 알림 타입"
        description="4가지 타입의 알림을 제공합니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Alert variant="info">
              정보성 메시지입니다. 사용자에게 유용한 정보를 제공할 때 사용합니다.
            </Alert>
            <Alert variant="success">
              성공 메시지입니다. 작업이 성공적으로 완료되었을 때 사용합니다.
            </Alert>
            <Alert variant="warning">
              경고 메시지입니다. 주의가 필요한 상황을 알릴 때 사용합니다.
            </Alert>
            <Alert variant="danger">
              오류 메시지입니다. 문제가 발생했을 때 사용합니다.
            </Alert>
          </div>
        }
        code={`<Alert variant="info">
  정보성 메시지입니다.
</Alert>

<Alert variant="success">
  성공 메시지입니다.
</Alert>

<Alert variant="warning">
  경고 메시지입니다.
</Alert>

<Alert variant="danger">
  오류 메시지입니다.
</Alert>`}
      />

      <ComponentViewer
        title="제목이 있는 알림"
        description="title 속성으로 제목을 추가할 수 있습니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Alert variant="info" title="알림">
              여기에 상세한 정보 내용이 들어갑니다. 제목과 함께 더 구조화된 메시지를 전달할 수 있습니다.
            </Alert>
            <Alert variant="success" title="업데이트 완료">
              모든 변경사항이 성공적으로 저장되었습니다.
            </Alert>
            <Alert variant="warning" title="주의 필요">
              이 작업은 되돌릴 수 없습니다. 계속하시겠습니까?
            </Alert>
            <Alert variant="danger" title="오류 발생">
              서버 연결에 실패했습니다. 네트워크 연결을 확인해주세요.
            </Alert>
          </div>
        }
        code={`<Alert variant="info" title="알림">
  여기에 상세한 정보 내용이 들어갑니다.
</Alert>

<Alert variant="success" title="업데이트 완료">
  모든 변경사항이 성공적으로 저장되었습니다.
</Alert>`}
      />

      <ComponentViewer
        title="닫기 가능한 알림"
        description="closable 속성으로 닫기 버튼을 추가할 수 있습니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Alert variant="info" title="닫을 수 있는 알림" closable>
              오른쪽 X 버튼을 클릭하여 이 알림을 닫을 수 있습니다.
            </Alert>
            <Alert
              variant="success"
              closable
              onClose={() => console.log('알림이 닫혔습니다')}
            >
              닫을 때 이벤트가 발생합니다.
            </Alert>
          </div>
        }
        code={`<Alert variant="info" title="닫을 수 있는 알림" closable>
  오른쪽 X 버튼을 클릭하여 이 알림을 닫을 수 있습니다.
</Alert>

<Alert 
  variant="success" 
  closable
  onClose={() => console.log('알림이 닫혔습니다')}
>
  닫을 때 이벤트가 발생합니다.
</Alert>`}
      />

      <ComponentViewer
        title="아이콘 없는 알림"
        description="showIcon을 false로 설정하면 아이콘을 숨길 수 있습니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Alert variant="info" showIcon={false}>
              아이콘 없이 메시지만 표시됩니다.
            </Alert>
            <Alert variant="warning" title="아이콘 없음" showIcon={false}>
              더 심플한 디자인을 원할 때 사용합니다.
            </Alert>
          </div>
        }
        code={`<Alert variant="info" showIcon={false}>
  아이콘 없이 메시지만 표시됩니다.
</Alert>

<Alert variant="warning" title="아이콘 없음" showIcon={false}>
  더 심플한 디자인을 원할 때 사용합니다.
</Alert>`}
      />
    </div>
  );
};

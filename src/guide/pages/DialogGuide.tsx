import React, { useState } from 'react';
import { Dialog, Button } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const DialogGuide: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);

  return (
    <div className="guide-page">
      <h1>Dialog 컴포넌트</h1>
      <p className="guide-intro">
        HTML5 네이티브 &lt;dialog&gt; 요소를 사용한 다이얼로그 컴포넌트입니다. 모달 방식으로 동작하며 중요한 메시지나 확인을 요청할 때 사용합니다.
      </p>

      <section className="guide-section">
        <h2>사용 가이드</h2>
        <ul>
          <li>간단한 알림이나 확인 메시지에는 Dialog를 사용하세요</li>
          <li>복잡한 UI나 여러 단계의 프로세스에는 Modal을 사용하세요</li>
          <li>ESC 키로 닫을 수 있도록 onClose 핸들러를 제공하세요</li>
          <li>제목을 명확하게 작성하여 사용자가 내용을 쉽게 이해할 수 있도록 하세요</li>
        </ul>
      </section>

      <section className="guide-section">
        <h2>Modal vs Dialog</h2>
        <table className="props-table">
          <thead>
            <tr>
              <th>특징</th>
              <th>Modal</th>
              <th>Dialog</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>구현</td>
              <td>커스텀 구현</td>
              <td>HTML5 네이티브</td>
            </tr>
            <tr>
              <td>스타일</td>
              <td>다양한 변형 (default, bottom, full)</td>
              <td>기본 스타일</td>
            </tr>
            <tr>
              <td>사용 사례</td>
              <td>복잡한 UI, 폼, 여러 단계 프로세스</td>
              <td>간단한 알림, 확인 메시지</td>
            </tr>
            <tr>
              <td>접근성</td>
              <td>수동 관리 필요</td>
              <td>브라우저가 자동 처리</td>
            </tr>
          </tbody>
        </table>
      </section>

      <InteractiveComponentViewer
        title="Dialog Playground"
        description="Props를 조정하면서 다이얼로그의 변화를 확인하세요."
        component={(props) => (
          <div>
            <p>우측의 'open' 체크박스를 클릭하여 다이얼로그를 열고 닫으세요.</p>
            <Dialog
              {...props}
              onClose={() => {
                // Playground에서는 상태 동기화가 어려우므로 경고만 표시하거나 무시
                console.log('Dialog closed');
              }}
            >
              <p>다이얼로그 내용입니다.</p>
              <p>Props를 변경하여 실시간으로 확인해보세요.</p>
            </Dialog>
          </div>
        )}
        propControls={[
          {
            name: 'open',
            type: 'boolean',
            defaultValue: false,
            description: '열림 상태',
          },
          {
            name: 'title',
            type: 'text',
            defaultValue: 'Dialog Title',
            description: '제목',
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
              <td><code>open</code></td>
              <td>boolean</td>
              <td>-</td>
              <td>다이얼로그 열림 상태 (필수)</td>
            </tr>
            <tr>
              <td><code>title</code></td>
              <td>string</td>
              <td>-</td>
              <td>다이얼로그 제목</td>
            </tr>
            <tr>
              <td><code>onClose</code></td>
              <td>function</td>
              <td>-</td>
              <td>닫기 이벤트 핸들러</td>
            </tr>
            <tr>
              <td><code>children</code></td>
              <td>ReactNode</td>
              <td>-</td>
              <td>다이얼로그 내용 (필수)</td>
            </tr>
          </tbody>
        </table>
      </section>




      <ComponentViewer
        title="기본 사용법"
        description="open 속성으로 다이얼로그의 표시 여부를 제어합니다."
        component={
          <div>
            <Button onClick={() => setIsOpen(true)}>
              다이얼로그 열기
            </Button>
            <Dialog
              open={isOpen}
              title="알림"
              onClose={() => setIsOpen(false)}
            >
              <p>이것은 기본 다이얼로그입니다.</p>
              <p>Close 버튼을 클릭하거나 ESC 키를 눌러 닫을 수 있습니다.</p>
            </Dialog>
          </div>
        }
        code={`const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>
  다이얼로그 열기
</Button>

<Dialog
  open={isOpen}
  title="알림"
  onClose={() => setIsOpen(false)}
>
  <p>다이얼로그 내용</p>
</Dialog>`}
      />

      <ComponentViewer
        title="확인 다이얼로그"
        description="사용자의 확인이 필요한 작업에 사용하는 예제입니다."
        component={
          <div>
            <Button variant="danger" onClick={() => setIsOpen2(true)}>
              삭제하기
            </Button>
            <Dialog
              open={isOpen2}
              title="삭제 확인"
              onClose={() => setIsOpen2(false)}
            >
              <p>정말로 이 항목을 삭제하시겠습니까?</p>
              <p style={{ color: '#dc2626', fontSize: '0.875rem' }}>
                이 작업은 되돌릴 수 없습니다.
              </p>
            </Dialog>
          </div>
        }
        code={`const [isOpen, setIsOpen] = useState(false);

<Button variant="danger" onClick={() => setIsOpen(true)}>
  삭제하기
</Button>

<Dialog
  open={isOpen}
  title="삭제 확인"
  onClose={() => setIsOpen(false)}
>
  <p>정말로 이 항목을 삭제하시겠습니까?</p>
  <p style={{ color: '#dc2626' }}>
    이 작업은 되돌릴 수 없습니다.
  </p>
</Dialog>`}
      />



    </div>
  );
};

import React, { useState } from 'react';
import { Modal, Button } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const ModalGuide: React.FC = () => {
  const [isDefaultOpen, setIsDefaultOpen] = useState(false);
  const [isBottomOpen, setIsBottomOpen] = useState(false);
  const [isFullOpen, setIsFullOpen] = useState(false);

  return (
    <div className="guide-page">
      <h1>Modal 컴포넌트</h1>
      <p className="guide-intro">
        화면 위에 오버레이되는 모달 다이얼로그 컴포넌트입니다. 중요한 정보를 표시하거나 사용자의 입력을 받을 때 사용합니다.
      </p>

      <section className="guide-section">
        <h2>사용 가이드</h2>
        <ul>
          <li><strong>기본 모달 (default)</strong>: 일반적인 알림, 확인 메시지, 간단한 폼에 사용</li>
          <li><strong>바텀 시트 (bottom)</strong>: 모바일 환경에서 옵션 선택, 필터링 등에 사용</li>
          <li><strong>전체 화면 (full)</strong>: 복잡한 폼, 상세 정보 표시, 여러 단계의 프로세스에 사용</li>
          <li>모달은 항상 제어 컴포넌트로 사용하며, <code>isOpen</code> 상태를 관리해야 합니다</li>
          <li><code>onClose</code> 핸들러를 제공하여 사용자가 모달을 닫을 수 있도록 해야 합니다</li>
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
        title="Modal Playground"
        description="Props를 조정하면서 모달의 변화를 확인하세요."
        component={(props) => (
          <div>
            <p>우측의 'isOpen' 체크박스를 클릭하여 모달을 열고 닫으세요.</p>
            <Modal
              {...props}
              onClose={() => {
                console.log('Modal closed');
              }}
            >
              <p>모달 내용입니다.</p>
              <p>Props를 변경하여 실시간으로 확인해보세요.</p>
            </Modal>
          </div>
        )}
        propControls={[
          {
            name: 'isOpen',
            type: 'boolean',
            defaultValue: false,
            description: '열림 상태',
          },
          {
            name: 'title',
            type: 'text',
            defaultValue: 'Modal Title',
            description: '제목',
          },
          {
            name: 'variant',
            type: 'select',
            defaultValue: 'default',
            options: [
              { value: 'default', label: 'Default' },
              { value: 'bottom', label: 'Bottom Sheet' },
              { value: 'full', label: 'Full Screen' },
            ],
            description: '모달 스타일',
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
              <td><code>isOpen</code></td>
              <td>boolean</td>
              <td>-</td>
              <td>모달 열림 상태 (필수)</td>
            </tr>
            <tr>
              <td><code>onClose</code></td>
              <td>function</td>
              <td>-</td>
              <td>모달 닫기 핸들러</td>
            </tr>
            <tr>
              <td><code>title</code></td>
              <td>string</td>
              <td>-</td>
              <td>모달 제목</td>
            </tr>
            <tr>
              <td><code>children</code></td>
              <td>ReactNode</td>
              <td>-</td>
              <td>모달 내용 (필수)</td>
            </tr>
            <tr>
              <td><code>variant</code></td>
              <td>'default' | 'bottom' | 'full'</td>
              <td>'default'</td>
              <td>모달 스타일 변형</td>
            </tr>
          </tbody>
        </table>
      </section>




      <ComponentViewer
        title="기본 모달 (Default)"
        description="화면 중앙에 표시되는 기본 모달입니다."
        component={
          <div>
            <Button onClick={() => setIsDefaultOpen(true)}>
              기본 모달 열기
            </Button>
            <Modal
              isOpen={isDefaultOpen}
              onClose={() => setIsDefaultOpen(false)}
              title="기본 모달"
            >
              <p>이것은 기본 모달입니다.</p>
              <p>배경을 클릭하거나 닫기 버튼을 클릭하면 닫힙니다.</p>
            </Modal>
          </div>
        }
        code={`const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>
  모달 열기
</Button>

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="기본 모달"
>
  <p>모달 내용</p>
</Modal>`}
      />

      <ComponentViewer
        title="바텀 시트 모달 (Bottom)"
        description="화면 하단에서 올라오는 바텀 시트 스타일 모달입니다."
        component={
          <div>
            <Button onClick={() => setIsBottomOpen(true)}>
              바텀 시트 열기
            </Button>
            <Modal
              isOpen={isBottomOpen}
              onClose={() => setIsBottomOpen(false)}
              title="바텀 시트"
              variant="bottom"
            >
              <p>화면 하단에서 올라오는 모달입니다.</p>
              <p>모바일 환경에 적합한 UI입니다.</p>
              <p>위쪽의 슬라이드 바를 드래그하거나 배경을 클릭하면 닫힙니다.</p>
            </Modal>
          </div>
        }
        code={`const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>
  바텀 시트 열기
</Button>

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="바텀 시트"
  variant="bottom"
>
  <p>바텀 시트 내용</p>
</Modal>`}
      />

      <ComponentViewer
        title="전체 화면 모달 (Full)"
        description="전체 화면을 차지하는 모달입니다."
        component={
          <div>
            <Button onClick={() => setIsFullOpen(true)}>
              전체 화면 모달 열기
            </Button>
            <Modal
              isOpen={isFullOpen}
              onClose={() => setIsFullOpen(false)}
              title="전체 화면 모달"
              variant="full"
            >
              <p>전체 화면을 차지하는 모달입니다.</p>
              <p>많은 내용을 표시하거나 복잡한 폼을 보여줄 때 유용합니다.</p>
              <div style={{ marginTop: '2rem' }}>
                <h4>추가 내용</h4>
                <p>여기에 더 많은 컨텐츠를 추가할 수 있습니다.</p>
                <ul>
                  <li>항목 1</li>
                  <li>항목 2</li>
                  <li>항목 3</li>
                </ul>
              </div>
            </Modal>
          </div>
        }
        code={`const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>
  전체 화면 모달 열기
</Button>

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="전체 화면 모달"
  variant="full"
>
  <p>전체 화면 모달 내용</p>
</Modal>`}
      />


    </div>
  );
};

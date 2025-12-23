import React, { useState } from 'react';
import { Snackbar, Button } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const SnackbarGuide: React.FC = () => {
  const [showSnackbar1, setShowSnackbar1] = useState(false);
  const [showSnackbar2, setShowSnackbar2] = useState(false);
  const [showSnackbar3, setShowSnackbar3] = useState(false);

  const showTemporary = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    setter(true);
    setTimeout(() => setter(false), 3000);
  };

  return (
    <div className="guide-page">
      <h1>Snackbar 컴포넌트</h1>
      <p className="guide-intro">
        화면 하단에 짧은 메시지를 표시하는 스낵바(토스트) 컴포넌트입니다. 사용자 작업의 결과를 알리는 데 사용합니다.
      </p>

      <section className="guide-section">
        <h2>사용 가이드</h2>
        <ul>
          <li><strong>짧은 메시지</strong>: 스낵바는 간결한 메시지를 표시하는 데 적합합니다 (1-2줄)</li>
          <li><strong>자동 닫기</strong>: 일반적으로 3-5초 후 자동으로 사라지도록 구현합니다</li>
          <li><strong>사용 사례</strong>:
            <ul>
              <li>파일 업로드 완료</li>
              <li>데이터 저장 성공/실패</li>
              <li>항목 삭제 확인</li>
              <li>네트워크 연결 상태 변경</li>
            </ul>
          </li>
          <li><strong>아이콘 활용</strong>: 메시지 앞에 이모지나 아이콘을 추가하여 시각적 피드백을 강화할 수 있습니다</li>
          <li><strong>중요한 정보는 피하기</strong>: 사용자가 놓칠 수 있으므로 중요한 정보는 Dialog나 Modal을 사용하세요</li>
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
              <td><code>message</code></td>
              <td>string</td>
              <td>-</td>
              <td>표시할 메시지 (필수)</td>
            </tr>
            <tr>
              <td><code>open</code></td>
              <td>boolean</td>
              <td>-</td>
              <td>스낵바 표시 여부 (필수)</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="버튼을 클릭하면 3초 동안 스낵바가 표시됩니다."
        component={
          <div>
            <Button onClick={() => showTemporary(setShowSnackbar1)}>
              스낵바 표시
            </Button>
            <Snackbar
              message="작업이 완료되었습니다."
              open={showSnackbar1}
            />
          </div>
        }
        code={`const [showSnackbar, setShowSnackbar] = useState(false);

const showTemporary = () => {
  setShowSnackbar(true);
  setTimeout(() => setShowSnackbar(false), 3000);
};

<Button onClick={showTemporary}>
  스낵바 표시
</Button>

<Snackbar
  message="작업이 완료되었습니다."
  open={showSnackbar}
/>`}
      />

      <ComponentViewer
        title="성공 메시지"
        description="작업 성공을 알리는 스낵바 예제입니다."
        component={
          <div>
            <Button variant="primary" onClick={() => showTemporary(setShowSnackbar2)}>
              저장하기
            </Button>
            <Snackbar
              message="✓ 성공적으로 저장되었습니다."
              open={showSnackbar2}
            />
          </div>
        }
        code={`<Button onClick={showTemporary}>
  저장하기
</Button>

<Snackbar
  message="✓ 성공적으로 저장되었습니다."
  open={showSnackbar}
/>`}
      />

      <ComponentViewer
        title="오류 메시지"
        description="오류 발생을 알리는 스낵바 예제입니다."
        component={
          <div>
            <Button variant="danger" onClick={() => showTemporary(setShowSnackbar3)}>
              삭제하기
            </Button>
            <Snackbar
              message="⚠ 삭제할 수 없습니다. 다시 시도해주세요."
              open={showSnackbar3}
            />
          </div>
        }
        code={`<Button onClick={showTemporary}>
  삭제하기
</Button>

<Snackbar
  message="⚠ 삭제할 수 없습니다. 다시 시도해주세요."
  open={showSnackbar}
/>`}
      />



      <section className="guide-section">
        <h2>일반적인 패턴</h2>
        <div >
          <pre>
            {`// 스낵바 관리 훅 예제
const useSnackbar = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const show = (msg: string, duration = 3000) => {
    setMessage(msg);
    setOpen(true);
    setTimeout(() => setOpen(false), duration);
  };

  return { open, message, show };
};

// 사용
const { open, message, show } = useSnackbar();

<Button onClick={() => show('저장되었습니다!')}>
  저장
</Button>

<Snackbar message={message} open={open} />`}
          </pre>
        </div>
      </section>
    </div>
  );
};

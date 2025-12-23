import React from 'react';
import { Accordion } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const AccordionGuide: React.FC = () => {
  return (
    <div className="guide-page">
      <h1>Accordion 컴포넌트</h1>
      <p className="guide-intro">
        콘텐츠를 접고 펼칠 수 있는 아코디언 컴포넌트입니다. 많은 정보를 효율적으로 표시할 때 유용합니다.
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
              <td><code>title</code></td>
              <td>string</td>
              <td>-</td>
              <td>아코디언 제목 (필수)</td>
            </tr>
            <tr>
              <td><code>children</code></td>
              <td>ReactNode</td>
              <td>-</td>
              <td>아코디언 내용 (필수)</td>
            </tr>
            <tr>
              <td><code>defaultOpen</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>초기 열림 상태</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="제목과 내용을 전달하여 아코디언을 생성합니다."
        component={
          <div style={{ maxWidth: '600px' }}>
            <Accordion title="아코디언 제목">
              <p>여기에 아코디언 내용이 표시됩니다. 클릭하면 접히고 펼쳐집니다.</p>
            </Accordion>
          </div>
        }
        code={`<Accordion title="아코디언 제목">
  <p>여기에 아코디언 내용이 표시됩니다.</p>
</Accordion>`}
      />

      <ComponentViewer
        title="기본 열림 상태"
        description="defaultOpen 속성으로 초기에 열린 상태로 표시할 수 있습니다."
        component={
          <div style={{ maxWidth: '600px' }}>
            <Accordion title="기본적으로 열려있는 아코디언" defaultOpen>
              <p>이 아코디언은 처음부터 열려있습니다.</p>
              <p>defaultOpen 속성을 true로 설정하면 됩니다.</p>
            </Accordion>
          </div>
        }
        code={`<Accordion title="기본적으로 열려있는 아코디언" defaultOpen>
  <p>이 아코디언은 처음부터 열려있습니다.</p>
</Accordion>`}
      />

      <ComponentViewer
        title="다중 아코디언"
        description="여러 개의 아코디언을 함께 사용할 수 있습니다."
        component={
          <div style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Accordion title="섹션 1" defaultOpen>
              <p>첫 번째 섹션의 내용입니다.</p>
              <ul>
                <li>항목 1</li>
                <li>항목 2</li>
                <li>항목 3</li>
              </ul>
            </Accordion>
            <Accordion title="섹션 2">
              <p>두 번째 섹션의 내용입니다.</p>
              <p>각 아코디언은 독립적으로 동작합니다.</p>
            </Accordion>
            <Accordion title="섹션 3">
              <p>세 번째 섹션의 내용입니다.</p>
              <p>여러 개를 동시에 열 수 있습니다.</p>
            </Accordion>
          </div>
        }
        code={`<Accordion title="섹션 1" defaultOpen>
  <p>첫 번째 섹션의 내용입니다.</p>
</Accordion>
<Accordion title="섹션 2">
  <p>두 번째 섹션의 내용입니다.</p>
</Accordion>
<Accordion title="섹션 3">
  <p>세 번째 섹션의 내용입니다.</p>
</Accordion>`}
      />

      <ComponentViewer
        title="실용 예제 - FAQ"
        description="자주 묻는 질문(FAQ) 페이지에서 사용하는 예제입니다."
        component={
          <div style={{ maxWidth: '700px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Accordion title="Q. 배송은 얼마나 걸리나요?" defaultOpen>
              <p>일반적으로 주문 후 2-3 영업일 내에 배송됩니다.</p>
              <p>지역에 따라 배송 기간이 다를 수 있습니다.</p>
            </Accordion>
            <Accordion title="Q. 반품은 어떻게 하나요?">
              <p>제품 수령 후 7일 이내에 반품 신청이 가능합니다.</p>
              <p>고객센터로 연락주시면 안내해드립니다.</p>
            </Accordion>
            <Accordion title="Q. 결제 방법은 무엇이 있나요?">
              <p>신용카드, 체크카드, 계좌이체, 무통장입금이 가능합니다.</p>
              <p>간편결제(카카오페이, 네이버페이 등)도 지원합니다.</p>
            </Accordion>
            <Accordion title="Q. 회원가입 혜택이 있나요?">
              <p>회원가입 시 즉시 사용 가능한 5,000원 쿠폰을 드립니다.</p>
              <p>또한 구매 금액의 5%를 적립금으로 적립해드립니다.</p>
            </Accordion>
          </div>
        }
        code={`<Accordion title="Q. 배송은 얼마나 걸리나요?" defaultOpen>
  <p>일반적으로 주문 후 2-3 영업일 내에 배송됩니다.</p>
</Accordion>
<Accordion title="Q. 반품은 어떻게 하나요?">
  <p>제품 수령 후 7일 이내에 반품 신청이 가능합니다.</p>
</Accordion>`}
      />
    </div>
  );
};

import React, { useState } from 'react';
import { DatePicker } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const DatePickerGuide: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('');


  return (
    <div className="guide-page">
      <h1>DatePicker 컴포넌트</h1>
      <p className="guide-intro">
        날짜를 선택할 수 있는 데이트피커 컴포넌트입니다. vanillajs-datepicker 라이브러리를 기반으로 구현되었습니다.
      </p>

      <section className="guide-section">
        <h2>사용 가이드</h2>
        <ul>
          <li>날짜 형식은 <code>format</code> 속성으로 지정합니다 (기본값: 'yyyy-mm-dd')</li>
          <li>달력 아이콘을 클릭하거나 입력 필드를 클릭하여 날짜 선택기를 열 수 있습니다</li>
          <li>ESC 키를 누르면 날짜 선택기가 닫힙니다</li>
          <li>키보드로 날짜를 직접 입력할 수도 있습니다</li>
          <li><code>options</code> 속성으로 추가 옵션을 전달할 수 있습니다 (minDate, maxDate 등)</li>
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
              <td><code>value</code></td>
              <td>string</td>
              <td>-</td>
              <td>선택된 날짜 값</td>
            </tr>
            <tr>
              <td><code>placeholder</code></td>
              <td>string</td>
              <td>-</td>
              <td>플레이스홀더 텍스트</td>
            </tr>
            <tr>
              <td><code>format</code></td>
              <td>string</td>
              <td>'yyyy-mm-dd'</td>
              <td>날짜 형식</td>
            </tr>
            <tr>
              <td><code>onChange</code></td>
              <td>function</td>
              <td>-</td>
              <td>날짜 변경 핸들러</td>
            </tr>
            <tr>
              <td><code>disabled</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>비활성화 상태</td>
            </tr>
            <tr>
              <td><code>readOnly</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>읽기 전용 상태</td>
            </tr>
            <tr>
              <td><code>label</code></td>
              <td>string</td>
              <td>-</td>
              <td>레이블 텍스트</td>
            </tr>
            <tr>
              <td><code>subText</code></td>
              <td>string</td>
              <td>-</td>
              <td>보조 텍스트</td>
            </tr>
            <tr>
              <td><code>info</code></td>
              <td>string</td>
              <td>-</td>
              <td>안내 메시지</td>
            </tr>
            <tr>
              <td><code>options</code></td>
              <td>object</td>
              <td>-</td>
              <td>datepicker 추가 옵션</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="달력 아이콘을 클릭하거나 입력 필드를 클릭하여 날짜를 선택합니다."
        component={
          <div style={{ maxWidth: '400px' }}>
            <DatePicker
              placeholder="날짜를 선택하세요"
            />
          </div>
        }
        code={`<DatePicker
  placeholder="날짜를 선택하세요"
/>`}
      />

      <ComponentViewer
        title="레이블과 함께 사용"
        description="label, subText, info 속성으로 추가 정보를 제공할 수 있습니다."
        component={
          <div style={{ maxWidth: '400px' }}>
            <DatePicker
              label="생년월일"
              subText="(필수)"
              placeholder="YYYY-MM-DD"
              info="정확한 생년월일을 입력해주세요"
            />
          </div>
        }
        code={`<DatePicker
  label="생년월일"
  subText="(필수)"
  placeholder="YYYY-MM-DD"
  info="정확한 생년월일을 입력해주세요"
/>`}
      />

      <ComponentViewer
        title="제어 컴포넌트 (Controlled)"
        description="value와 onChange로 날짜 상태를 관리합니다."
        component={
          <div style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <DatePicker
              label="날짜 선택"
              value={selectedDate}
              onChange={(value) => setSelectedDate(value)}
              placeholder="날짜를 선택하세요"
            />
            <p style={{ padding: '1rem', background: '#f3f4f6', borderRadius: '0.5rem' }}>
              선택한 날짜: <strong>{selectedDate || '없음'}</strong>
            </p>
          </div>
        }
        code={`const [selectedDate, setSelectedDate] = useState('');

<DatePicker
  label="날짜 선택"
  value={selectedDate}
  onChange={(value) => setSelectedDate(value)}
  placeholder="날짜를 선택하세요"
/>
<p>선택한 날짜: {selectedDate || '없음'}</p>`}
      />

      <ComponentViewer
        title="날짜 형식 변경"
        description="format 속성으로 날짜 표시 형식을 변경할 수 있습니다."
        component={
          <div style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <DatePicker
              label="YYYY-MM-DD 형식"
              format="yyyy-mm-dd"
              placeholder="2024-01-01"
            />
            <DatePicker
              label="MM/DD/YYYY 형식"
              format="mm/dd/yyyy"
              placeholder="01/01/2024"
            />
            <DatePicker
              label="DD.MM.YYYY 형식"
              format="dd.mm.yyyy"
              placeholder="01.01.2024"
            />
          </div>
        }
        code={`<DatePicker
  format="yyyy-mm-dd"
  placeholder="2024-01-01"
/>

<DatePicker
  format="mm/dd/yyyy"
  placeholder="01/01/2024"
/>

<DatePicker
  format="dd.mm.yyyy"
  placeholder="01.01.2024"
/>`}
      />

      <ComponentViewer
        title="비활성화 및 읽기 전용"
        description="disabled와 readOnly 속성을 사용할 수 있습니다."
        component={
          <div style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <DatePicker
              label="비활성화"
              placeholder="선택 불가"
              disabled
            />
            <DatePicker
              label="읽기 전용"
              value="2024-01-01"
              readOnly
            />
          </div>
        }
        code={`<DatePicker
  label="비활성화"
  placeholder="선택 불가"
  disabled
/>

<DatePicker
  label="읽기 전용"
  value="2024-01-01"
  readOnly
/>`}
      />


    </div>
  );
};

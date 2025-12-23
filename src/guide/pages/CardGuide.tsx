import React from 'react';
import { Card, CardHeader, CardBody, CardFooter, Button } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const CardGuide: React.FC = () => {
  return (
    <div className="guide-page">
      <h1>Card 컴포넌트</h1>
      <p className="guide-intro">
        컨텐츠를 그룹화하여 표시하는 카드 컴포넌트입니다.
      </p>

      {/* Interactive Playground */}
      <InteractiveComponentViewer
        title="Card Playground"
        description="Props를 조정하면서 실시간으로 카드의 변화를 확인하세요."
        component={(props) => (
          <Card {...props} style={{ minWidth: '250px' }}>
            <CardHeader>
              <h3 style={{ margin: 0 }}>카드 제목</h3>
              <p style={{ margin: 0, fontSize: '0.875rem', color: '#737373' }}>
                부제목 또는 설명
              </p>
            </CardHeader>
            <CardBody>
              <p>
                카드의 주요 컨텐츠가 여기에 들어갑니다.
                여러 줄의 텍스트와 다양한 요소를 포함할 수 있습니다.
              </p>
            </CardBody>
            <CardFooter>
              <Button variant="primary" size="sm">확인</Button>
              <Button variant="ghost" size="sm">취소</Button>
            </CardFooter>
          </Card>
        )}
        propControls={[
          {
            name: 'variant',
            type: 'select',
            defaultValue: 'default',
            options: [
              { value: 'default', label: 'Default' },
              { value: 'elevated', label: 'Elevated' },
              { value: 'outlined', label: 'Outlined' },
              { value: 'glass', label: 'Glass' },
            ],
            description: '카드 스타일',
          },
          {
            name: 'padding',
            type: 'select',
            defaultValue: 'md',
            options: [
              { value: 'none', label: 'None' },
              { value: 'sm', label: 'Small' },
              { value: 'md', label: 'Medium' },
              { value: 'lg', label: 'Large' },
            ],
            description: '패딩 크기',
          },
          {
            name: 'hover',
            type: 'boolean',
            defaultValue: false,
            description: '호버 효과',
          },
        ]}
        notes={[
          'Props를 실시간으로 조정하여 카드의 다양한 조합을 테스트할 수 있습니다',
          'glass 변형은 반투명 배경과 블러 효과를 제공합니다',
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
              <td><code>variant</code></td>
              <td>'default' | 'elevated' | 'outlined' | 'glass'</td>
              <td>'default'</td>
              <td>카드 스타일 변형</td>
            </tr>
            <tr>
              <td><code>padding</code></td>
              <td>'none' | 'sm' | 'md' | 'lg'</td>
              <td>'md'</td>
              <td>내부 패딩 크기</td>
            </tr>
            <tr>
              <td><code>hover</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>호버 효과 활성화</td>
            </tr>
            <tr>
              <td><code>onClick</code></td>
              <td>function</td>
              <td>-</td>
              <td>클릭 핸들러</td>
            </tr>
          </tbody>
        </table>
      </section>



      <ComponentViewer
        title="기본 변형 (Variants)"
        description="4가지 카드 스타일을 제공합니다."
        component={
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', width: '100%' }}>
            <Card variant="default">
              <CardBody>
                <h4>Default</h4>
                <p>기본 카드 스타일</p>
              </CardBody>
            </Card>
            <Card variant="elevated">
              <CardBody>
                <h4>Elevated</h4>
                <p>높은 그림자 효과</p>
              </CardBody>
            </Card>
            <Card variant="outlined">
              <CardBody>
                <h4>Outlined</h4>
                <p>테두리 스타일</p>
              </CardBody>
            </Card>
            <Card variant="glass">
              <CardBody>
                <h4>Glass</h4>
                <p>글래스모피즘</p>
              </CardBody>
            </Card>
          </div>
        }
        code={`<Card variant="default">
  <CardBody>
    <h4>Default</h4>
    <p>기본 카드 스타일</p>
  </CardBody>
</Card>

<Card variant="elevated">
  <CardBody>
    <h4>Elevated</h4>
    <p>높은 그림자 효과</p>
  </CardBody>
</Card>

<Card variant="outlined">
  <CardBody>
    <h4>Outlined</h4>
    <p>테두리 스타일</p>
  </CardBody>
</Card>

<Card variant="glass">
  <CardBody>
    <h4>Glass</h4>
    <p>글래스모피즘</p>
  </CardBody>
</Card>`}
      />



      <ComponentViewer
        title="호버 효과 (Hover)"
        description="마우스를 올리면 카드가 위로 올라오는 효과입니다."
        component={
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', width: '100%' }}>
            <Card hover>
              <CardBody>
                <h4>Hover Me!</h4>
                <p>마우스를 올려보세요</p>
              </CardBody>
            </Card>
            <Card variant="elevated" hover>
              <CardBody>
                <h4>Hover Effect</h4>
                <p>부드러운 애니메이션</p>
              </CardBody>
            </Card>
          </div>
        }
        code={`<Card hover>
  <CardBody>
    <h4>Hover Me!</h4>
    <p>마우스를 올려보세요</p>
  </CardBody>
</Card>`}
      />

      <ComponentViewer
        title="섹션 구조 (Header, Body, Footer)"
        description="카드를 Header, Body, Footer로 구조화할 수 있습니다."
        component={
          <div style={{ maxWidth: '400px', width: '100%' }}>
            <Card variant="elevated">
              <CardHeader>
                <h3 style={{ margin: 0 }}>카드 제목</h3>
                <p style={{ margin: 0, fontSize: '0.875rem', color: '#737373' }}>
                  부제목 또는 설명
                </p>
              </CardHeader>
              <CardBody>
                <p>
                  카드의 주요 컨텐츠가 여기에 들어갑니다.
                  여러 줄의 텍스트와 다양한 요소를 포함할 수 있습니다.
                </p>
              </CardBody>
              <CardFooter>
                <Button variant="primary" size="sm">확인</Button>
                <Button variant="ghost" size="sm">취소</Button>
              </CardFooter>
            </Card>
          </div>
        }
        code={`<Card variant="elevated">
  <CardHeader>
    <h3>카드 제목</h3>
    <p>부제목 또는 설명</p>
  </CardHeader>
  <CardBody>
    <p>카드의 주요 컨텐츠가 여기에 들어갑니다.</p>
  </CardBody>
  <CardFooter>
    <Button variant="primary" size="sm">확인</Button>
    <Button variant="ghost" size="sm">취소</Button>
  </CardFooter>
</Card>`}
      />

      <ComponentViewer
        title="클릭 가능한 카드 (Clickable)"
        description="onClick 핸들러를 추가하면 자동으로 클릭 가능한 스타일이 적용됩니다."
        component={
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', width: '100%' }}>
            <Card hover onClick={() => alert('카드 1 클릭!')}>
              <CardBody>
                <h4>클릭 가능 카드 1</h4>
                <p>클릭해보세요!</p>
              </CardBody>
            </Card>
            <Card hover onClick={() => alert('카드 2 클릭!')}>
              <CardBody>
                <h4>클릭 가능 카드 2</h4>
                <p>클릭해보세요!</p>
              </CardBody>
            </Card>
          </div>
        }
        code={`<Card hover onClick={() => alert('카드 클릭!')}>
  <CardBody>
    <h4>클릭 가능 카드</h4>
    <p>클릭해보세요!</p>
  </CardBody>
</Card>`}
      />
    </div>
  );
};

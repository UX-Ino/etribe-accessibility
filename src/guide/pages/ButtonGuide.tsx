import React from 'react';
import { Button } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const ButtonGuide: React.FC = () => {
  return (
    <div className="guide-page">
      <h1>Button 컴포넌트</h1>
      <p className="guide-intro">
        기본 버튼 컴포넌트입니다.
      </p>

      <InteractiveComponentViewer
        title="Button Playground"
        description="Props를 조정하면서 버튼의 변화를 확인하세요."
        component={(props) => (
          <Button {...props}>Button</Button>
        )}
        propControls={[
          {
            name: 'variant',
            type: 'select',
            defaultValue: 'default',
            options: [
              { value: 'default', label: 'Default' },
              { value: 'primary', label: 'Primary' },
              { value: 'secondary', label: 'Secondary' },
              { value: 'ghost', label: 'Ghost' },
              { value: 'outline', label: 'Outline' },
              { value: 'danger', label: 'Danger' },
            ],
            description: '버튼 스타일',
          },
          {
            name: 'size',
            type: 'select',
            defaultValue: 'md',
            options: [
              { value: 'sm', label: 'Small' },
              { value: 'md', label: 'Medium' },
              { value: 'lg', label: 'Large' },
            ],
            description: '버튼 크기',
          },
          {
            name: 'disabled',
            type: 'boolean',
            defaultValue: false,
            description: '비활성화',
          },
          {
            name: 'full',
            type: 'boolean',
            defaultValue: false,
            description: '전체 너비',
          },
        ]}
      />


      <ComponentViewer
        title="기본 변형 (Variants)"
        description="Default와 Primary 스타일을 지원합니다."
        component={
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button>Default</Button>
            <Button variant="primary">Primary</Button>
          </div>
        }
        code={`<Button>Default</Button>
<Button variant="primary">Primary</Button>`}
      />

      <ComponentViewer
        title="Full Width"
        description="전체 너비 버튼입니다."
        component={
          <div style={{ width: '300px' }}>
            <Button full>Full Width</Button>
          </div>
        }
        code={`<Button full>Full Width</Button>`}
      />
    </div>
  );
};

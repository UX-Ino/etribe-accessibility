import React from 'react';
import { Input } from '../../components';
import { ComponentViewer } from '../ComponentViewer';
import { InteractiveComponentViewer } from '../InteractiveComponentViewer';

export const InputGuide: React.FC = () => {
  return (
    <div className="guide-page">
      <h1>Input 컴포넌트</h1>
      <p className="guide-intro">
        기본 입력 필드 컴포넌트입니다.
      </p>

      <InteractiveComponentViewer
        title="Input Playground"
        description="Props를 조정하면서 입력 필드의 변화를 확인하세요."
        component={(props) => (
          <div style={{ maxWidth: '400px' }}>
            <Input {...props} />
          </div>
        )}
        propControls={[
          {
            name: 'label',
            type: 'text',
            defaultValue: 'Label',
            description: '레이블',
          },
          {
            name: 'subText',
            type: 'text',
            defaultValue: '',
            description: '보조 텍스트',
          },
          {
            name: 'info',
            type: 'text',
            defaultValue: '',
            description: '정보 텍스트',
          },
          {
            name: 'placeholder',
            type: 'text',
            defaultValue: 'Placeholder',
            description: '플레이스홀더',
          },
          {
            name: 'disabled',
            type: 'boolean',
            defaultValue: false,
            description: '비활성화',
          },
          {
            name: 'readOnly',
            type: 'boolean',
            defaultValue: false,
            description: '읽기 전용',
          },
          {
            name: 'status',
            type: 'select',
            defaultValue: 'default',
            options: [
              { value: 'default', label: 'Default' },
              { value: 'error', label: 'Error' },
              { value: 'success', label: 'Success' },
            ],
            description: '상태',
          },
        ]}
      />


      <ComponentViewer
        title="기본 사용"
        description="Label, SubText, Info를 지원합니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '400px' }}>
            <Input
              label="Label"
              placeholder="Placeholder"
            />
            <Input
              label="Label with SubText"
              subText="(Optional)"
              placeholder="Placeholder"
            />
            <Input
              label="Label with Info"
              info="This is some information."
              placeholder="Placeholder"
            />
          </div>
        }
        code={`<Input label="Label" placeholder="Placeholder" />
<Input label="Label with SubText" subText="(Optional)" placeholder="Placeholder" />
<Input label="Label with Info" info="This is some information." placeholder="Placeholder" />`}
      />

      <ComponentViewer
        title="Disabled / ReadOnly"
        description="비활성화 및 읽기 전용 상태입니다."
        component={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '400px' }}>
            <Input label="Disabled" disabled placeholder="Disabled" />
            <Input label="ReadOnly" readOnly defaultValue="ReadOnly Value" />
          </div>
        }
        code={`<Input label="Disabled" disabled placeholder="Disabled" />
<Input label="ReadOnly" readOnly defaultValue="ReadOnly Value" />`}
      />
    </div>
  );
};

import React, { useState } from 'react';

export interface ComponentViewerProps {
  title: string;
  description: string;
  component: React.ReactNode;
  code: string;
  notes?: string[];
}

export const ComponentViewer: React.FC<ComponentViewerProps> = ({
  title,
  description,
  component,
  code,
  notes,
}) => {
  const [showCode, setShowCode] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    alert('코드가 클립보드에 복사되었습니다!');
  };

  return (
    <div className="component-viewer">
      <div className="component-viewer__header">
        <h3 className="component-viewer__title">{title}</h3>
        <p className="component-viewer__description">{description}</p>
      </div>

      <div className="component-viewer__preview">
        {component}
      </div>

      <div className="component-viewer__actions">
        <button
          className="component-viewer__action-btn"
          onClick={() => setShowCode(!showCode)}
        >
          {showCode ? '코드 숨기기' : '코드 보기'}
        </button>
        <button
          className="component-viewer__action-btn component-viewer__action-btn--copy"
          onClick={copyToClipboard}
        >
          복사
        </button>
      </div>

      {showCode && (
        <div className="component-viewer__code">
          <pre>
            <code>{code}</code>
          </pre>
        </div>
      )}

      {notes && notes.length > 0 && (
        <div className="component-viewer__notes">
          <h4>참고사항</h4>
          <ul>
            {notes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';

export interface PropControl {
  name: string;
  type: 'select' | 'boolean' | 'text' | 'number';
  defaultValue: any;
  options?: { value: any; label: string }[];
  description?: string;
}

export interface InteractiveComponentViewerProps {
  title: string;
  description: string;
  component: (props: any) => React.ReactNode;
  propControls: PropControl[];
  notes?: string[];
}

export const InteractiveComponentViewer: React.FC<InteractiveComponentViewerProps> = ({
  title,
  description,
  component,
  propControls,
  notes,
}) => {
  // Initialize props state
  const initialProps = propControls.reduce((acc, control) => {
    acc[control.name] = control.defaultValue;
    return acc;
  }, {} as any);

  const [props, setProps] = useState(initialProps);
  const [showCode, setShowCode] = useState(false);

  const handlePropChange = (name: string, value: any) => {
    setProps((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Generate code string based on current props
  const generateCode = () => {
    const propsString = Object.entries(props)
      .filter(([_, value]) => value !== undefined && value !== '')
      .map(([key, value]) => {
        if (typeof value === 'boolean') {
          return value ? key : '';
        } else if (typeof value === 'string') {
          return `${key}="${value}"`;
        } else if (typeof value === 'number') {
          return `${key}={${value}}`;
        }
        return `${key}="${value}"`;
      })
      .filter(Boolean)
      .join(' ');

    return `<${title.split(' ')[0]} ${propsString} />`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateCode());
    alert('코드가 클립보드에 복사되었습니다!');
  };

  const resetProps = () => {
    setProps(initialProps);
  };

  return (
    <div className="component-viewer">
      <div className="component-viewer__header">
        <h3 className="component-viewer__title">{title}</h3>
        <p className="component-viewer__description">{description}</p>
      </div>

      {/* Props Controls */}
      <div className="interactive-controls">
        <div className="interactive-controls__header">
          <h4>Props 조정</h4>
          <button className="interactive-controls__reset" onClick={resetProps}>
            초기화
          </button>
        </div>
        <div className="interactive-controls__grid">
          {propControls.map((control) => (
            <div key={control.name} className="prop-control">
              <label className="prop-control__label">
                {control.name}
                {control.description && (
                  <span className="prop-control__desc">{control.description}</span>
                )}
              </label>

              {control.type === 'select' && (
                <select
                  className="prop-control__select"
                  value={props[control.name]}
                  onChange={(e) => handlePropChange(control.name, e.target.value)}
                >
                  {control.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              )}

              {control.type === 'boolean' && (
                <label className="prop-control__checkbox">
                  <input
                    type="checkbox"
                    checked={props[control.name]}
                    onChange={(e) => handlePropChange(control.name, e.target.checked)}
                  />
                  <span>{props[control.name] ? 'true' : 'false'}</span>
                </label>
              )}

              {control.type === 'text' && (
                <input
                  type="text"
                  className="prop-control__input"
                  value={props[control.name]}
                  onChange={(e) => handlePropChange(control.name, e.target.value)}
                />
              )}

              {control.type === 'number' && (
                <input
                  type="number"
                  className="prop-control__input"
                  value={props[control.name]}
                  onChange={(e) => handlePropChange(control.name, parseInt(e.target.value) || 0)}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className="component-viewer__preview">
        {component(props)}
      </div>

      {/* Actions */}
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

      {/* Code Display */}
      {showCode && (
        <div className="component-viewer__code">
          <pre>
            <code>{generateCode()}</code>
          </pre>
        </div>
      )}

      {/* Notes */}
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

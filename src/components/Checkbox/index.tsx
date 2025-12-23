import React from 'react';

export type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function Checkbox({ label, id, ...props }: CheckboxProps) {
  const inputId = id || React.useId();
  return (
    <div className="component-input">
      <label className="checkbox-inner" htmlFor={inputId}>
        <input id={inputId} type="checkbox" {...props} />
        <span className="checkbox-item">
          {label ? <span className="checkbox-txt">{label}</span> : null}
        </span>
      </label>
    </div>
  );
}

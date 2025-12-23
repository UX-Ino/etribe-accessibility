import React from 'react';

export type RadioProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function Radio({ label, id, name, ...props }: RadioProps) {
  const inputId = id || React.useId();
  return (
    <div className="component-input">
      <label className="radio-inner" htmlFor={inputId}>
        <input id={inputId} type="radio" name={name} {...props} />
        <span className="radio-item">{label ? <span className="radio-txt">{label}</span> : null}</span>
      </label>
    </div>
  );
}

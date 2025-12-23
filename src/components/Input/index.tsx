import React from 'react';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  subText?: string;
  info?: string;
};

export default function Input({ label, subText, info, className = '', id, disabled, readOnly, ...props }: InputProps) {
  const inputId = id || React.useId();
  const wrapperClasses = [
    'component-input',
    disabled ? 'input-disabled' : '',
    readOnly ? 'input-readonly' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div className={wrapperClasses}>
      {label ? (
        <div className="input-label">
          <span className="label-txt">{label}</span>
          {subText ? <span className="input-sub-txt">{subText}</span> : null}
        </div>
      ) : null}
      <div className="input-field">
        <input id={inputId} disabled={disabled} readOnly={readOnly} {...props} />
      </div>
      {info ? <div className="input-info">{info}</div> : null}
    </div>
  );
}

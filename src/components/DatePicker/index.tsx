import React from 'react';

// Ensure the vendored datepicker script is loaded (vanillajs-datepicker)
import '../../assets/scripts/lib/datepicker.js';

type DatePickerOptions = Record<string, any>;

export type DatePickerProps = {
  value?: string;
  placeholder?: string;
  format?: string;
  options?: DatePickerOptions;
  onChange?: (value: string, date?: Date) => void;
  disabled?: boolean;
  readOnly?: boolean;
  label?: string;
  subText?: string;
  info?: string;
  className?: string;
};

export default function DatePicker({
  value,
  placeholder,
  format = 'yyyy-mm-dd',
  options,
  onChange,
  disabled,
  readOnly,
  label,
  subText,
  info,
  className = '',
}: DatePickerProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const dpRef = React.useRef<any>(null);

  React.useEffect(() => {
    const input = inputRef.current;
    const Datepicker = (window as any).Datepicker;
    if (!input || !Datepicker) return;
    const inst = new Datepicker(input, {
      autohide: true,
      format,
      ...options,
    });
    dpRef.current = inst;
    const onChanged = (e: any) => {
      const d: Date | undefined = e?.detail?.date ? new Date(e.detail.date) : undefined;
      const val = input.value;
      onChange?.(val, d);
    };
    input.addEventListener('changeDate', onChanged as any);
    return () => {
      input.removeEventListener('changeDate', onChanged as any);
      dpRef.current = null;
    };
  }, [format, options, onChange]);

  React.useEffect(() => {
    if (inputRef.current && typeof value === 'string' && inputRef.current.value !== value) {
      inputRef.current.value = value;
    }
  }, [value]);

  const wrapperClasses = [
    'component-input',
    disabled ? 'input-disabled' : '',
    readOnly ? 'input-readonly' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const openCalendar = React.useCallback(() => {
    try {
      dpRef.current?.show?.();
    } catch (_) {
      // fallback to focusing input
      inputRef.current?.focus();
    }
  }, []);

  return (
    <div className="component-datepicker">
      <div className={wrapperClasses}>
        {label ? (
          <div className="input-label">
            <span className="label-txt">{label}</span>
            {subText ? <span className="input-sub-txt">{subText}</span> : null}
          </div>
        ) : null}
        <div className="input-field">
          <input
            ref={inputRef}
            className="datepicker-btn-trigger"
            placeholder={placeholder}
            aria-label={label || '날짜 선택'}
            disabled={disabled}
            readOnly={readOnly}
          />
          <button
            type="button"
            className="input-field-btn datepicker-state"
            aria-label="달력 열기"
            onClick={openCalendar}
            disabled={disabled}
          >
            <span className="hide-txt">달력</span>
            <i className="ico-calendar ico-normal" aria-hidden="true"></i>
          </button>
        </div>
        {info ? <div className="input-info">{info}</div> : null}
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';

export type SelectOption = { label: string; value: string; disabled?: boolean };
export type SelectProps = Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> & {
  options: SelectOption[];
  variant?: 'native' | 'custom';
  placeholder?: string;
  onChange?: (value: string) => void;
};

export default function Select({
  options,
  className = '',
  variant = 'custom',
  placeholder,
  value,
  defaultValue,
  onChange,
  disabled,
  ...props
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string>(
    (value as string) || (defaultValue as string) || ''
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  // Sync internal state with controlled value prop
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value as string);
    }
  }, [value]);

  const handleSelect = (val: string) => {
    if (value === undefined) {
      setSelectedValue(val);
    }
    onChange?.(val);
    setIsOpen(false);
  };

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // GSAP Animations
  useLayoutEffect(() => {
    if (variant !== 'custom' || !listRef.current) return;

    const list = listRef.current;

    if (isOpen) {
      gsap.set(list, { display: 'block', opacity: 0, y: -10 });
      gsap.to(list, { duration: 0.2, opacity: 1, y: 0, ease: 'power2.out' });
      triggerRef.current?.classList.add('active'); // Optional: for styling trigger when open
    } else {
      gsap.to(list, {
        duration: 0.2,
        opacity: 0,
        y: -10,
        ease: 'power2.in',
        onComplete: () => {
          gsap.set(list, { display: 'none' });
        }
      });
      triggerRef.current?.classList.remove('active');
    }
  }, [isOpen, variant]);

  // Keyboard Navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (isOpen) {
        // If open and Enter/Space, maybe select focused? 
        // For simplicity, just toggle for now or handle selection if we track focused index
        setIsOpen(!isOpen);
      } else {
        setIsOpen(true);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      // Simple next/prev logic could go here, but for now let's stick to basic open/close
      // Implementing full aria-activedescendant logic would be better for a robust component
    }
  };

  if (variant === 'native') {
    return (
      <div className={["component-select", className].filter(Boolean).join(' ')}>
        <select
          className="select-list"
          value={selectedValue}
          onChange={(e) => handleSelect(e.target.value)}
          disabled={disabled}
          {...props}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((op) => (
            <option key={op.value} value={op.value} disabled={op.disabled}>
              {op.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  // Custom Variant
  const selectedOption = options.find(op => op.value === selectedValue);
  const displayLabel = selectedOption ? selectedOption.label : (placeholder || options[0]?.label || '');

  return (
    <div
      className={["component-select type-custom", isOpen ? 'show' : '', className].filter(Boolean).join(' ')}
      ref={containerRef}
    >
      {/* Hidden select for form submission if needed, or just accessibility fallback */}
      <select
        className="hidden-select"
        style={{ display: 'none' }}
        value={selectedValue}
        onChange={() => { }}
        name={props.name}
        disabled={disabled}
      >
        {options.map((op) => (
          <option key={op.value} value={op.value}>{op.label}</option>
        ))}
      </select>

      <div
        className="select-box"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={handleKeyDown}
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        ref={triggerRef}
      >
        {displayLabel}
      </div>

      <div className="select-options" ref={listRef} role="listbox">
        {options.map((op) => (
          <div
            key={op.value}
            className={["option", selectedValue === op.value ? 'current' : '', op.disabled ? 'disabled' : ''].filter(Boolean).join(' ')}
            onClick={() => !op.disabled && handleSelect(op.value)}
            role="option"
            aria-selected={selectedValue === op.value}
            data-value={op.value}
          >
            {op.label}
          </div>
        ))}
      </div>
    </div>
  );
}

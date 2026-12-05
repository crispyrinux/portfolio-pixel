import React from "react";
import { IconCheck, IconWarning } from "./PixelIcons";

export interface TextInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helperText?: string;
  error?: string;
}

export function TextInput({
  id,
  label,
  helperText,
  error,
  className = "",
  ...props
}: TextInputProps) {
  const messageId = `${id}-message`;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-xs font-semibold tracking-wider text-[var(--ink-primary)] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? messageId : undefined}
        className={`min-h-[44px] w-full border-2 bg-[var(--surface-card)] px-3.5 py-2 font-sans text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] ${
          error
            ? "border-[var(--status-danger)]"
            : "border-[var(--border-default)]"
        }`}
        {...props}
      />
      {error ? (
        <p
          id={messageId}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 border-2 border-[var(--status-danger)] bg-[var(--surface-card)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--status-danger)]"
        >
          <IconWarning size={14} />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={messageId} className="mt-1.5 font-mono text-xs text-[var(--ink-secondary)]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  helperText?: string;
  error?: string;
}

export function TextArea({
  id,
  label,
  helperText,
  error,
  className = "",
  rows = 4,
  ...props
}: TextAreaProps) {
  const messageId = `${id}-message`;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-xs font-semibold tracking-wider text-[var(--ink-primary)] uppercase"
      >
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? messageId : undefined}
        className={`w-full border-2 bg-[var(--surface-card)] px-3.5 py-2.5 font-sans text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] ${
          error
            ? "border-[var(--status-danger)]"
            : "border-[var(--border-default)]"
        }`}
        {...props}
      />
      {error ? (
        <p
          id={messageId}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 border-2 border-[var(--status-danger)] bg-[var(--surface-card)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--status-danger)]"
        >
          <IconWarning size={14} />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={messageId} className="mt-1.5 font-mono text-xs text-[var(--ink-secondary)]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  label: string;
  options: SelectOption[];
}

export function SelectField({
  id,
  label,
  options,
  className = "",
  ...props
}: SelectFieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-xs font-semibold tracking-wider text-[var(--ink-primary)] uppercase"
      >
        {label}
      </label>
      <select
        id={id}
        className="min-h-[44px] w-full cursor-pointer border-2 border-[var(--border-default)] bg-[var(--surface-card)] px-3.5 py-2 font-mono text-base text-[var(--ink-primary)]"
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export interface CheckboxFieldProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function CheckboxField({
  id,
  label,
  checked,
  onChange,
}: CheckboxFieldProps) {
  return (
    <label
      htmlFor={id}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-3 py-1 font-mono text-sm text-[var(--ink-primary)] select-none"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span className="flex h-6 w-6 items-center justify-center border-2 border-[var(--border-default)] bg-[var(--surface-card)] peer-checked:bg-[var(--accent-primary)] peer-checked:text-[var(--accent-on-primary)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus-ring)]">
        {checked && <IconCheck size={14} />}
      </span>
      <span>{label}</span>
    </label>
  );
}

export interface FilterTabOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export interface FilterTabGroupProps<T extends string> {
  ariaLabel: string;
  options: FilterTabOption<T>[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}

export function FilterTabGroup<T extends string>({
  ariaLabel,
  options,
  value,
  onChange,
  className = "",
}: FilterTabGroupProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`flex flex-wrap gap-2.5 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-2 border-[var(--border-default)] px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition-[transform,box-shadow,background-color] duration-[var(--duration-fast)] ease-[var(--ease-theme)] ${
              active
                ? "translate-x-0.5 translate-y-0.5 bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-[var(--shadow-pressed)]"
                : "bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-[var(--shadow-interactive)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--surface-muted)]"
            }`}
          >
            <span>{opt.label}</span>
            {typeof opt.count === "number" && (
              <span className="border border-current px-1.5 py-0.5 text-[11px] leading-none">
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

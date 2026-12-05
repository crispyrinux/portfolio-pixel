import React from "react";

export interface SpecRow {
  label: string;
  value: React.ReactNode;
}

export interface HardwareSpecFrameProps {
  code: string;
  title: string;
  rows?: SpecRow[];
  children?: React.ReactNode;
  accentHeader?: boolean;
  className?: string;
}

export function HardwareSpecFrame({
  code,
  title,
  rows,
  children,
  accentHeader = true,
  className = "",
}: HardwareSpecFrameProps) {
  return (
    <div
      className={`border-2 border-[var(--border-default)] bg-[var(--surface-card)] shadow-[var(--shadow-surface)] ${className}`}
    >
      <div
        className={`flex items-center justify-between gap-3 border-b-2 border-[var(--border-default)] px-4 py-2.5 ${
          accentHeader
            ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
            : "bg-[var(--surface-muted)] text-[var(--ink-primary)]"
        }`}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider uppercase">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 border border-current bg-current"
          />
          <span>{title}</span>
        </div>
        <span className="font-mono text-xs font-semibold">{code}</span>
      </div>

      {children && <div className="p-4 sm:p-5">{children}</div>}

      {rows && rows.length > 0 && (
        <dl className="divide-y-2 divide-[var(--border-default)] border-t-2 border-[var(--border-default)] first:border-t-0">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[9.5rem_1fr] sm:items-baseline sm:gap-3"
            >
              <dt className="font-mono text-xs font-semibold tracking-wide text-[var(--ink-secondary)] uppercase">
                {row.label}
              </dt>
              <dd className="font-mono text-sm text-[var(--ink-primary)]">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

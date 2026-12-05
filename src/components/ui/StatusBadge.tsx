import React from "react";
import { IconCheck, IconWarning } from "./PixelIcons";

export type BadgeTone = "completed" | "in-progress" | "neutral" | "sky";

export interface StatusBadgeProps {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}

export function StatusBadge({
  tone = "neutral",
  children,
  className = "",
}: StatusBadgeProps) {
  const styles: Record<BadgeTone, string> = {
    completed:
      "border-2 border-[var(--border-default)] bg-[var(--surface-card)] text-[var(--status-success)]",
    "in-progress":
      "border-2 border-[var(--border-default)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]",
    sky: "border-2 border-[var(--border-default)] bg-[var(--surface-sky-band)] text-[var(--ink-on-sky)]",
    neutral:
      "border-2 border-[var(--border-default)] bg-[var(--surface-muted)] text-[var(--ink-primary)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider uppercase ${styles[tone]} ${className}`}
    >
      {tone === "completed" && <IconCheck size={12} />}
      {tone === "in-progress" && <IconWarning size={12} />}
      {tone === "sky" && (
        <span aria-hidden="true" className="inline-block h-2 w-2 bg-current" />
      )}
      <span>{children}</span>
    </span>
  );
}

export function TechTag({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block border border-[var(--border-default)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink-primary)] ${className}`}
    >
      {children}
    </span>
  );
}

export interface SegmentedMeterProps {
  label: string;
  activeSegments: number;
  totalSegments?: number;
  statusText: string;
  className?: string;
}

export function SegmentedMeter({
  label,
  activeSegments,
  totalSegments = 8,
  statusText,
  className = "",
}: SegmentedMeterProps) {
  const clamped = Math.max(0, Math.min(totalSegments, activeSegments));

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-xs">
        <span className="font-semibold text-[var(--ink-primary)]">{label}</span>
        <span className="text-[var(--ink-secondary)]">{statusText}</span>
      </div>
      <div
        role="img"
        aria-label={`${label}: ${statusText} (${clamped} of ${totalSegments} stages active)`}
        className="grid gap-1.5 border-2 border-[var(--border-default)] bg-[var(--surface-card)] p-1.5"
        style={{ gridTemplateColumns: `repeat(${totalSegments}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: totalSegments }).map((_, idx) => (
          <span
            key={idx}
            className={`block h-3 border border-[var(--border-default)] ${
              idx < clamped
                ? "bg-[var(--accent-secondary)]"
                : "bg-[var(--surface-muted)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

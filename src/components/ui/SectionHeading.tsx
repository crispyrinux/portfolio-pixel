import React from "react";

export interface SectionHeadingProps {
  indexCode: string;
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({
  indexCode,
  id,
  title,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-[68ch] ${className}`}>
      <p className="font-mono text-xs font-bold tracking-widest text-[var(--ink-secondary)] uppercase">
        {indexCode}
      </p>
      <h2
        id={id}
        className="mt-2 font-display text-[clamp(1.35rem,2.8vw,2rem)] leading-[1.15] font-bold text-[var(--ink-primary)]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 font-sans text-base leading-relaxed text-[var(--ink-secondary)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

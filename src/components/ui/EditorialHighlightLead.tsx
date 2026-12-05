import React from "react";

export interface EditorialHighlightLeadProps {
  children: React.ReactNode;
  className?: string;
}

export function HighlightMark({ children }: { children: React.ReactNode }) {
  return <mark className="mark-highlight font-medium not-italic">{children}</mark>;
}

export function EditorialHighlightLead({
  children,
  className = "",
}: EditorialHighlightLeadProps) {
  return (
    <p
      className={`max-w-[62ch] font-mono text-[0.9375rem] leading-[1.7] text-[var(--ink-primary)] sm:text-base ${className}`}
    >
      {children}
    </p>
  );
}

import React from "react";

export type SurfaceVariant = "card" | "elevated" | "muted" | "selected";

export interface SurfaceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SurfaceVariant;
  selectedLabel?: string;
  as?: "div" | "article" | "section";
  children: React.ReactNode;
}

export function SurfaceCard({
  variant = "card",
  selectedLabel = "ACTIVE SPEC",
  as: Component = "div",
  className = "",
  children,
  ...props
}: SurfaceCardProps) {
  const variantClasses: Record<SurfaceVariant, string> = {
    card: "border-2 border-[var(--border-default)] bg-[var(--surface-card)] shadow-[var(--shadow-surface)]",
    elevated:
      "border-2 border-[var(--border-default)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] shadow-[var(--shadow-surface)]",
    muted:
      "border-2 border-[var(--border-default)] bg-[var(--surface-muted)] shadow-none",
    selected:
      "relative border-[3px] border-[var(--border-strong)] bg-[var(--surface-card)] shadow-[var(--shadow-surface)]",
  };

  return (
    <Component
      className={`p-5 sm:p-7 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {variant === "selected" && (
        <div className="mb-4 inline-flex items-center gap-1.5 border-2 border-[var(--border-default)] bg-[var(--accent-primary)] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[var(--accent-on-primary)] uppercase">
          <span aria-hidden="true" className="inline-block h-2 w-2 bg-current" />
          <span>{selectedLabel}</span>
        </div>
      )}
      {children}
    </Component>
  );
}

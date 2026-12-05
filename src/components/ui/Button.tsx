import React from "react";

export type ButtonVariant = "primary" | "ink" | "secondary" | "ghost";
export type ButtonSize = "md" | "sm";

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

export type ButtonProps = SharedButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement>;

export type LinkButtonProps = SharedButtonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  disabled = false,
  className = ""
) {
  const base =
    "inline-flex min-h-[44px] items-center justify-center gap-2 font-mono font-semibold tracking-wide transition-[transform,box-shadow,background-color,color] duration-[var(--duration-fast)] ease-[var(--ease-theme)] select-none";

  const sizing =
    size === "sm" ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm";

  if (disabled) {
    return `${base} ${sizing} cursor-not-allowed border-2 border-dashed border-[var(--border-default)] bg-[var(--surface-muted)] text-[var(--ink-muted)] opacity-60 shadow-none ${className}`;
  }

  const variants: Record<ButtonVariant, string> = {
    primary:
      "cursor-pointer border-2 border-[var(--border-default)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-[var(--shadow-interactive)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--accent-primary-hover)] hover:shadow-[var(--shadow-hover)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[var(--shadow-pressed)]",
    ink: "cursor-pointer border-2 border-[var(--border-default)] bg-[var(--ink-primary)] text-[var(--surface-card)] shadow-[var(--shadow-interactive)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:opacity-92 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[var(--shadow-pressed)]",
    secondary:
      "cursor-pointer border-2 border-[var(--border-default)] bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-[var(--shadow-interactive)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--surface-muted)] hover:shadow-[var(--shadow-hover)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[var(--shadow-pressed)]",
    ghost:
      "cursor-pointer border-2 border-transparent px-3 text-[var(--ink-primary)] underline decoration-2 underline-offset-4 hover:bg-[var(--highlight-mark)] active:translate-y-px",
  };

  return `${base} ${sizing} ${variants[variant]} ${className}`;
}

export function Button({
  variant = "primary",
  size = "md",
  disabled,
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={getButtonClasses(variant, size, Boolean(disabled), className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className = "",
  href,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a
      href={href}
      className={getButtonClasses(variant, size, false, className)}
      {...props}
    >
      {children}
    </a>
  );
}

import React from "react";

export interface PixelSpeechCalloutProps {
  kicker?: string;
  speaker?: string;
  speakerRole?: string;
  tailPosition?: "bottom-left" | "bottom-right" | "none";
  children: React.ReactNode;
  className?: string;
}

export function PixelSpeechCallout({
  kicker,
  speaker,
  speakerRole,
  tailPosition = "bottom-left",
  children,
  className = "",
}: PixelSpeechCalloutProps) {
  return (
    <figure className={`relative ${className}`}>
      <div className="relative border-2 border-[var(--border-default)] bg-[var(--surface-card)] px-4 py-3.5 shadow-[var(--shadow-interactive)] sm:px-5 sm:py-4">
        {/* Stepped corner pixel notches echoing the reference poster's speech bubble */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-0.5 -left-0.5 h-1.5 w-1.5 bg-[var(--surface-canvas)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-0.5 -right-0.5 h-1.5 w-1.5 bg-[var(--surface-canvas)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-0.5 -left-0.5 h-1.5 w-1.5 bg-[var(--surface-canvas)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-0.5 -bottom-0.5 h-1.5 w-1.5 bg-[var(--surface-canvas)]"
        />

        {kicker && (
          <p className="mb-1.5 font-mono text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
            {kicker}
          </p>
        )}
        <div className="font-mono text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
          {children}
        </div>

        {tailPosition !== "none" && (
          <svg
            aria-hidden="true"
            width="20"
            height="14"
            viewBox="0 0 20 14"
            className={`pixel-crisp absolute -bottom-[14px] ${
              tailPosition === "bottom-right" ? "right-6" : "left-6"
            }`}
          >
            <rect x="4" y="0" width="10" height="4" fill="var(--surface-card)" />
            <rect x="2" y="0" width="2" height="6" fill="var(--border-default)" />
            <rect x="14" y="0" width="2" height="4" fill="var(--border-default)" />
            <rect x="4" y="4" width="8" height="4" fill="var(--surface-card)" />
            <rect x="0" y="6" width="4" height="4" fill="var(--border-default)" />
            <rect x="12" y="4" width="2" height="4" fill="var(--border-default)" />
            <rect x="4" y="8" width="6" height="2" fill="var(--border-default)" />
            <rect x="0" y="10" width="6" height="2" fill="var(--border-default)" />
          </svg>
        )}
      </div>

      {speaker && (
        <figcaption
          className={`mt-4 font-mono text-xs ${
            tailPosition === "bottom-right" ? "text-right" : "text-left"
          }`}
        >
          <span className="font-semibold text-[var(--ink-primary)]">{speaker}</span>
          {speakerRole && (
            <span className="block text-[var(--ink-secondary)]">{speakerRole}</span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

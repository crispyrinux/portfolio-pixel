import React from "react";

export interface PixelMosaicDividerProps {
  variant?:
    | "yellow-to-sky"
    | "sky-to-canvas"
    | "canvas-to-sky"
    | "yellow-to-canvas"
    | "canvas-to-yellow";
  className?: string;
}

const PATTERN_COLUMNS = [
  [1, 1, 0],
  [1, 0, 0],
  [1, 1, 1],
  [1, 1, 0],
  [0, 0, 0],
  [1, 0, 0],
  [1, 1, 0],
  [1, 0, 1],
  [1, 1, 0],
  [1, 0, 0],
  [0, 1, 0],
  [1, 1, 0],
  [1, 1, 1],
  [1, 0, 0],
  [1, 1, 0],
  [0, 0, 0],
  [1, 1, 0],
  [1, 0, 0],
  [1, 1, 1],
  [1, 0, 0],
  [1, 1, 0],
  [0, 1, 0],
  [1, 0, 0],
  [1, 1, 0],
];

export function PixelMosaicDivider({
  variant = "yellow-to-sky",
  className = "",
}: PixelMosaicDividerProps) {
  const colorPairs: Record<
    NonNullable<PixelMosaicDividerProps["variant"]>,
    { top: string; bottom: string }
  > = {
    "yellow-to-sky": {
      top: "var(--surface-elevated)",
      bottom: "var(--surface-sky-band)",
    },
    "sky-to-canvas": {
      top: "var(--surface-sky-band)",
      bottom: "var(--surface-canvas)",
    },
    "canvas-to-sky": {
      top: "var(--surface-canvas)",
      bottom: "var(--surface-sky-band)",
    },
    "yellow-to-canvas": {
      top: "var(--surface-elevated)",
      bottom: "var(--surface-canvas)",
    },
    "canvas-to-yellow": {
      top: "var(--surface-canvas)",
      bottom: "var(--surface-elevated)",
    },
  };

  const { top, bottom } = colorPairs[variant];
  const cols = PATTERN_COLUMNS.length;
  const rows = 3;

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none ${className}`}
      style={{ backgroundColor: bottom }}
    >
      <svg
        viewBox={`0 0 ${cols * 16} ${rows * 16}`}
        preserveAspectRatio="none"
        className="pixel-crisp block h-8 w-full sm:h-10"
      >
        <rect width={cols * 16} height={rows * 16} fill={bottom} />
        {PATTERN_COLUMNS.map((col, colIdx) =>
          col.map((cell, rowIdx) =>
            cell === 1 ? (
              <rect
                key={`${colIdx}-${rowIdx}`}
                x={colIdx * 16}
                y={rowIdx * 16}
                width={16}
                height={16}
                fill={top}
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
}

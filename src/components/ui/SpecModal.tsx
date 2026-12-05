"use client";

import React, { useEffect, useRef } from "react";
import { IconClose } from "./PixelIcons";

export interface SpecModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  code?: string;
  children: React.ReactNode;
}

export function SpecModal({
  open,
  onClose,
  title,
  code = "SPEC-VIEW",
  children,
}: SpecModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Move focus inside on open and restore focus to the triggering element on close.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      openerRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) {
        dialog.showModal();
      }
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
      openerRef.current?.focus();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="spec-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl border-[3px] border-[var(--border-default)] bg-[var(--surface-card)] p-0 text-[var(--ink-primary)] shadow-[var(--shadow-surface)]"
    >
      <div className="flex items-center justify-between gap-3 border-b-2 border-[var(--border-default)] bg-[var(--accent-primary)] px-4 py-3 text-[var(--accent-on-primary)] sm:px-6">
        <div>
          <p className="font-mono text-[11px] font-bold tracking-widest uppercase">
            {code}
          </p>
          <h2 id="spec-modal-title" className="font-display text-base font-bold sm:text-lg">
            {title}
          </h2>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border-2 border-[var(--accent-on-primary)] bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-[var(--shadow-pressed)] hover:bg-[var(--surface-muted)]"
        >
          <IconClose size={16} />
        </button>
      </div>

      <div className="max-h-[75dvh] overflow-y-auto p-5 sm:p-6">{children}</div>
    </dialog>
  );
}

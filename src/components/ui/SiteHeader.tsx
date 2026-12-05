"use client";

import React, { useState } from "react";
import { NAV_ITEMS, PERSONAL_INFO, type NavItem } from "@/data/portfolio";
import { Button, LinkButton } from "./Button";
import {
  IconClose,
  IconFileSpec,
  IconGitHub,
  IconMenu,
} from "./PixelIcons";
import { SpecModal } from "./SpecModal";
import { ThemeToggle } from "./ThemeToggle";

export interface SiteHeaderProps {
  items?: NavItem[];
  activeSection?: string;
}

export function SiteHeader({
  items = NAV_ITEMS,
  activeSection,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-[var(--border-default)] bg-[var(--surface-card)]">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-2.5 font-mono text-sm font-bold text-[var(--ink-primary)]"
          >
            <span className="inline-flex h-8 items-center border-2 border-[var(--border-default)] bg-[var(--accent-primary)] px-2 font-display text-xs font-bold text-[var(--accent-on-primary)]">
              {PERSONAL_INFO.monogram}
            </span>
            <span className="hidden tracking-tight md:inline">
              crispyrinux
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {items.map((item) => {
              const isActive =
                activeSection && item.href === `#${activeSection}`;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex min-h-[44px] items-center px-3 font-mono text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? "border-2 border-[var(--border-default)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
                      : "border-2 border-transparent text-[var(--ink-primary)] hover:bg-[var(--highlight-mark)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub profile crispyrinux in a new tab"
              className="hidden min-h-[44px] items-center gap-1.5 border-2 border-[var(--border-default)] bg-[var(--surface-card)] px-3 py-2 font-mono text-xs font-semibold text-[var(--ink-primary)] shadow-[var(--shadow-interactive)] transition-[transform,box-shadow,background-color] duration-[var(--duration-fast)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--surface-muted)] sm:inline-flex"
            >
              <IconGitHub size={15} />
              <span>GitHub</span>
            </a>

            {PERSONAL_INFO.resumeUrl ? (
              <LinkButton
                href={PERSONAL_INFO.resumeUrl}
                size="sm"
                variant="primary"
                download
                className="hidden sm:inline-flex"
              >
                <IconFileSpec size={15} />
                <span>Resume</span>
              </LinkButton>
            ) : (
              <Button
                size="sm"
                variant="primary"
                onClick={() => setResumeModalOpen(true)}
                className="hidden sm:inline-flex"
              >
                <IconFileSpec size={15} />
                <span>Resume</span>
              </Button>
            )}

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-2 border-[var(--border-default)] bg-[var(--accent-primary)] px-3 py-2 font-mono text-xs font-bold text-[var(--accent-on-primary)] shadow-[var(--shadow-interactive)] lg:hidden"
            >
              {mobileOpen ? <IconClose size={15} /> : <IconMenu size={15} />}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t-2 border-[var(--border-default)] bg-[var(--surface-card)] px-4 py-4 lg:hidden"
          >
            <ul className="grid gap-2">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center border-2 border-[var(--border-default)] bg-[var(--surface-muted)] px-4 font-mono text-sm font-semibold text-[var(--ink-primary)] active:bg-[var(--accent-primary)] active:text-[var(--accent-on-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2.5 border-t-2 border-[var(--border-default)] pt-4">
              <LinkButton
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                className="flex-1"
              >
                <IconGitHub size={15} />
                <span>GitHub</span>
              </LinkButton>

              {PERSONAL_INFO.resumeUrl ? (
                <LinkButton
                  href={PERSONAL_INFO.resumeUrl}
                  variant="primary"
                  size="sm"
                  download
                  className="flex-1"
                >
                  <IconFileSpec size={15} />
                  <span>Resume PDF</span>
                </LinkButton>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setMobileOpen(false);
                    setResumeModalOpen(true);
                  }}
                  className="flex-1"
                >
                  <IconFileSpec size={15} />
                  <span>Resume / CV</span>
                </Button>
              )}
            </div>
          </nav>
        )}
      </header>

      <SpecModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        code="CV-SPEC // PLACEHOLDER"
        title="Curriculum Vitae & Engineering Summary"
      >
        <div className="space-y-4">
          <div className="border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-3.5 font-mono text-xs leading-relaxed text-[var(--ink-primary)]">
            {PERSONAL_INFO.resumePlaceholderNote}
          </div>

          <div className="space-y-2 text-sm text-[var(--ink-secondary)]">
            <p className="font-semibold text-[var(--ink-primary)]">
              {PERSONAL_INFO.name} ({PERSONAL_INFO.role})
            </p>
            <p>
              {PERSONAL_INFO.major}, {PERSONAL_INFO.university} | GPA:{" "}
              {PERSONAL_INFO.gpa} | {PERSONAL_INFO.location}
            </p>
            <p>
              Direct inquiry:{" "}
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Resume%20Request%20-%20Hammam%20Muhammad%20Yazid`}
                className="font-mono font-semibold text-[var(--ink-primary)] underline decoration-2 underline-offset-4"
              >
                {PERSONAL_INFO.email}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <LinkButton
              href={`mailto:${PERSONAL_INFO.email}?subject=Resume%20Request%20-%20Hammam%20Muhammad%20Yazid`}
              variant="primary"
              size="sm"
            >
              Request Full PDF via Email
            </LinkButton>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setResumeModalOpen(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </SpecModal>
    </>
  );
}

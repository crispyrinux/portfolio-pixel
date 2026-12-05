"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  HardwareSpecFrame,
  IconExternal,
  IconGitHub,
  IconLocationPin,
  IconServerStack,
  LinkButton,
  PixelMosaicDivider,
  PixelSpeechCallout,
} from "@/components/ui";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const leftClusterY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const rightClusterY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  return (
    <section ref={heroRef} id="home" aria-label="Introduction">
      <div className="relative overflow-hidden bg-[var(--surface-elevated)] pt-10 pb-12 text-[var(--ink-primary)] sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Hide marginal poster pixel blocks below 1280px so text never competes with edge trim. */}
        <motion.svg
          style={prefersReducedMotion ? undefined : { y: leftClusterY }}
          aria-hidden="true"
          width="48"
          height="224"
          viewBox="0 0 48 224"
          className="pixel-crisp pointer-events-none absolute top-8 left-0 hidden opacity-90 xl:block"
        >
          <rect x="0" y="0" width="16" height="32" fill="var(--ink-primary)" />
          <rect x="16" y="16" width="16" height="16" fill="var(--ink-primary)" />
          <rect x="32" y="32" width="16" height="16" fill="var(--ink-primary)" />
          <rect x="0" y="48" width="32" height="16" fill="var(--ink-primary)" />
          <rect x="0" y="64" width="16" height="64" fill="var(--ink-primary)" />
          <rect x="16" y="128" width="16" height="32" fill="var(--ink-primary)" />
          <rect x="0" y="160" width="16" height="48" fill="var(--ink-primary)" />
        </motion.svg>

        <motion.svg
          style={prefersReducedMotion ? undefined : { y: rightClusterY }}
          aria-hidden="true"
          width="48"
          height="192"
          viewBox="0 0 48 192"
          className="pixel-crisp pointer-events-none absolute top-12 right-0 hidden opacity-90 xl:block"
        >
          <rect x="32" y="0" width="16" height="32" fill="var(--ink-primary)" />
          <rect x="16" y="32" width="32" height="16" fill="var(--ink-primary)" />
          <rect x="32" y="64" width="16" height="48" fill="var(--ink-primary)" />
          <rect x="16" y="112" width="16" height="16" fill="var(--ink-primary)" />
          <rect x="32" y="144" width="16" height="32" fill="var(--ink-primary)" />
        </motion.svg>

        <div className="mx-auto grid max-w-[1120px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-[1.22fr_0.98fr] lg:gap-10">
          <div className="space-y-5">
            <h1 className="font-display text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.06] font-bold tracking-tight text-[var(--ink-primary)]">
              {PERSONAL_INFO.name.toUpperCase()}
            </h1>

            <p className="max-w-[54ch] font-sans text-lg leading-snug font-bold text-[var(--ink-primary)] sm:text-xl">
              {PERSONAL_INFO.positioningTitle}
            </p>

            <p className="max-w-[58ch] font-mono text-sm leading-[1.7] text-[var(--ink-primary)] sm:text-base">
              {PERSONAL_INFO.brandingStatement}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <LinkButton href="#projects" variant="ink">
                <IconServerStack size={16} />
                <span>Inspect System Dossiers</span>
              </LinkButton>

              <LinkButton href="#experience" variant="secondary">
                <span>Experience Timeline</span>
              </LinkButton>

              <LinkButton
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <IconGitHub size={16} />
                <span>@{PERSONAL_INFO.githubHandle}</span>
                <IconExternal size={13} />
              </LinkButton>
            </div>

            <div className="pt-2">
              <PixelSpeechCallout
                tailPosition="none"
                kicker="ENGINEERING FOCUS // FIRST PRINCIPLES"
              >
                Designing reliable REST and WebSocket services, transactional
                PostgreSQL schemas, encrypted peer-to-peer protocols, and
                reproducible cloud deployments.
              </PixelSpeechCallout>
            </div>
          </div>

          <div>
            <HardwareSpecFrame
              code="UGM // BACKEND-SYS"
              title="Architecture Stack Blueprint"
              accentHeader={false}
              rows={[
                {
                  label: "Education",
                  value: `${PERSONAL_INFO.major}, ${PERSONAL_INFO.university} (GPA ${PERSONAL_INFO.gpa})`,
                },
                {
                  label: "Base",
                  value: (
                    <span className="inline-flex items-center gap-1.5">
                      <IconLocationPin size={14} />
                      <span>
                        {PERSONAL_INFO.location} / {PERSONAL_INFO.timezone}
                      </span>
                    </span>
                  ),
                },
                {
                  label: "Current Work",
                  value: "Software Engineer Intern @ Diskominfo Kulon Progo",
                },
              ]}
            >
              <svg
                viewBox="0 0 380 156"
                role="img"
                aria-label="System architecture diagram showing Transport Layer (REST, WebSocket, TCP mTLS 1.3), Service Layer (Go Gin, NestJS, Concurrency Control), and Persistence Layer (PostgreSQL ACID, Redis State, On-Chain Sync)"
                className="pixel-crisp h-auto w-full border-2 border-[var(--border-default)] bg-[var(--surface-muted)]"
              >
                <rect
                  x="12"
                  y="12"
                  width="356"
                  height="36"
                  fill="var(--surface-card)"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />
                <rect
                  x="12"
                  y="12"
                  width="92"
                  height="36"
                  fill="var(--accent-primary)"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />
                <text
                  x="20"
                  y="34"
                  fill="var(--accent-on-primary)"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  TRANSPORT
                </text>
                <text
                  x="114"
                  y="34"
                  fill="var(--ink-primary)"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  REST API / WebSocket / Raw TCP + mTLS 1.3
                </text>

                <line
                  x1="104"
                  y1="48"
                  x2="104"
                  y2="60"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />
                <line
                  x1="276"
                  y1="48"
                  x2="276"
                  y2="60"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />

                <rect
                  x="12"
                  y="60"
                  width="356"
                  height="36"
                  fill="var(--surface-card)"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />
                <rect
                  x="12"
                  y="60"
                  width="92"
                  height="36"
                  fill="var(--surface-sky-band)"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />
                <text
                  x="20"
                  y="82"
                  fill="var(--ink-on-sky)"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  RUNTIME
                </text>
                <text
                  x="114"
                  y="82"
                  fill="var(--ink-primary)"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Go (Gin) / TypeScript (NestJS) / Ed25519
                </text>

                <line
                  x1="104"
                  y1="96"
                  x2="104"
                  y2="108"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />
                <line
                  x1="276"
                  y1="96"
                  x2="276"
                  y2="108"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />

                <rect
                  x="12"
                  y="108"
                  width="356"
                  height="36"
                  fill="var(--surface-card)"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />
                <rect
                  x="12"
                  y="108"
                  width="92"
                  height="36"
                  fill="var(--accent-primary)"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                />
                <text
                  x="20"
                  y="130"
                  fill="var(--accent-on-primary)"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  STATE / DB
                </text>
                <text
                  x="114"
                  y="130"
                  fill="var(--ink-primary)"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  PostgreSQL / MySQL / Redis / AWS EC2
                </text>
              </svg>
            </HardwareSpecFrame>
          </div>
        </div>
      </div>

      <PixelMosaicDivider variant="yellow-to-sky" />

      <div className="bg-[var(--surface-sky-band)] py-4 text-[var(--ink-on-sky)] sm:py-5">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 font-mono text-xs font-bold tracking-wider uppercase sm:px-6">
          <span>BACKEND ARCHITECTURE</span>
          <span aria-hidden="true" className="hidden sm:inline">
            {"//"}
          </span>
          <span>DISTRIBUTED &amp; P2P PROTOCOLS</span>
          <span aria-hidden="true" className="hidden sm:inline">
            {"//"}
          </span>
          <span>CLOUD INFRASTRUCTURE &amp; DEVOPS</span>
          <span aria-hidden="true" className="hidden md:inline">
            {"//"}
          </span>
          <span>WEB3 STATE RECONCILIATION</span>
        </div>
      </div>

      <PixelMosaicDivider variant="sky-to-canvas" />
    </section>
  );
}

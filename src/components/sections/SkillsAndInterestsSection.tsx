import React from "react";
import {
  PixelMosaicDivider,
  SectionHeading,
  SectionReveal,
  SurfaceCard,
  TopologyGraph,
} from "@/components/ui";
import { ENGINEERING_INTERESTS, SKILL_DOMAINS } from "@/data/portfolio";

export function SkillsAndInterestsSection() {
  return (
    <>
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="border-t-2 border-[var(--border-default)] bg-[var(--surface-muted)] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <SectionReveal>
            <SectionHeading
              indexCode="04 // TECHNICAL SKILLS"
              id="skills-heading"
              title="STACK ORGANIZED BY ARCHITECTURAL DOMAIN"
              subtitle="Grouped by the role each tool plays across a backend system rather than arbitrary percentage meters."
            />

            <div className="mt-10 space-y-5">
              {SKILL_DOMAINS.map((group, idx) => (
                <SurfaceCard
                  key={group.id}
                  className="grid gap-5 lg:grid-cols-[17rem_1fr] lg:items-start"
                >
                  <div className="border-b-2 border-[var(--border-default)] pb-3 lg:border-r-2 lg:border-b-0 lg:pr-5 lg:pb-0">
                    <p className="font-mono text-xs font-bold text-[var(--ink-secondary)]">
                      DOMAIN 0{idx + 1}
                    </p>
                    <h3 className="mt-1 font-sans text-lg font-bold text-[var(--ink-primary)]">
                      {group.domain}
                    </h3>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {group.architecturalRole}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="border-2 border-[var(--border-default)] bg-[var(--surface-canvas)] px-3.5 py-2.5"
                      >
                        <p className="font-mono text-sm font-bold text-[var(--ink-primary)]">
                          {skill.name}
                        </p>
                        <p className="mt-1 font-sans text-xs leading-snug text-[var(--ink-secondary)]">
                          {skill.context}
                        </p>
                      </div>
                    ))}
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      <PixelMosaicDivider variant="canvas-to-sky" />

      <div className="bg-[var(--surface-sky-band)] py-6 text-[var(--ink-on-sky)]">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <p className="font-mono text-xs font-bold tracking-widest uppercase">
            05 // ENGINEERING INTERESTS / CURRENT EXPLORATION
          </p>
          <h2 className="mt-1.5 font-display text-[clamp(1.35rem,2.8vw,2rem)] leading-[1.15] font-bold">
            HOW SYSTEMS CONNECT UNDER THE HOOD
          </h2>
        </div>
      </div>

      <PixelMosaicDivider variant="sky-to-canvas" />

      <section
        id="interests"
        aria-label="Engineering Interests"
        className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 sm:py-16"
      >
        <SectionReveal>
          <p className="mb-6 max-w-[65ch] font-sans text-base leading-relaxed text-[var(--ink-secondary)]">
            Areas I am actively studying and prototyping right now. Select any
            node in the architecture mesh (by click or keyboard) to inspect the
            engineering questions and tools tying them together.
          </p>
          <TopologyGraph nodes={ENGINEERING_INTERESTS} />
        </SectionReveal>
      </section>
    </>
  );
}

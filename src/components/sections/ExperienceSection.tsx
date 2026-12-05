import React from "react";
import {
  SectionHeading,
  SectionReveal,
  StatusBadge,
  SurfaceCard,
  TechTag,
} from "@/components/ui";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  const primaryRoles = EXPERIENCES.filter((item) => item.tier === "primary");
  const milestoneRoles = EXPERIENCES.filter((item) => item.tier === "milestone");

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-y-2 border-[var(--border-default)] bg-[var(--surface-muted)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <SectionReveal>
          <SectionHeading
            indexCode="02 // PROFESSIONAL EXPERIENCE"
            id="experience-heading"
            title="ENGINEERING ROLES / TECHNICAL COLLABORATION"
            subtitle="Experience across public-sector software delivery, real-time competition backend engineering, student product teams, and competitive programming."
          />

          <div className="relative mt-10 space-y-8 pl-0 md:pl-8">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 hidden w-0.5 bg-[var(--border-default)] md:block"
            />

            {primaryRoles.map((exp, idx) => (
              <div key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[27px] hidden h-4 w-4 border-2 border-[var(--border-default)] bg-[var(--accent-primary)] md:block"
                />

                <SurfaceCard as="article" className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[var(--border-default)] pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[var(--ink-secondary)]">
                          EXP-0{idx + 1}
                        </span>
                        {exp.isCurrent ? (
                          <StatusBadge tone="sky">Current</StatusBadge>
                        ) : (
                          <StatusBadge tone="completed">Completed</StatusBadge>
                        )}
                        <span className="font-mono text-xs font-semibold text-[var(--ink-secondary)]">
                          {exp.timeline}
                        </span>
                      </div>
                      <h3 className="mt-2 font-sans text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                        {exp.position}
                      </h3>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink-secondary)]">
                        {exp.organization} ({exp.location})
                      </p>
                    </div>
                  </div>

                  <p className="max-w-[68ch] font-sans text-base leading-relaxed text-[var(--ink-primary)]">
                    {exp.summary}
                  </p>

                  <div
                    className={`grid gap-6 ${
                      exp.platformScope ? "lg:grid-cols-[1.25fr_0.95fr]" : "grid-cols-1"
                    }`}
                  >
                    <div>
                      <h4 className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                        Engineering Responsibilities
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 inline-block h-2 w-2 shrink-0 bg-[var(--ink-primary)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {exp.platformScope && (
                      <div className="border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-4">
                        <h4 className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                          Platform Modules Covered
                        </h4>
                        <ul className="mt-2.5 space-y-2">
                          {exp.platformScope.map((mod) => (
                            <li
                              key={mod}
                              className="flex items-start gap-2 font-mono text-xs leading-relaxed text-[var(--ink-primary)]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--ink-primary)]"
                              />
                              <span>{mod}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 border-t-2 border-[var(--border-default)] pt-4">
                    {exp.technologies.map((tech) => (
                      <TechTag key={tech}>{tech}</TechTag>
                    ))}
                  </div>
                </SurfaceCard>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="mb-4 font-mono text-xs font-bold tracking-widest text-[var(--ink-secondary)] uppercase">
              CAMPUS ENGINEERING / COMPETITIVE PROGRAMMING MILESTONES
            </h3>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {milestoneRoles.map((exp, idx) => (
                <SurfaceCard
                  key={exp.id}
                  as="article"
                  className="flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--ink-secondary)]">
                        EXP-0{primaryRoles.length + idx + 1}
                      </span>
                      {exp.isCurrent && <StatusBadge tone="sky">Active</StatusBadge>}
                    </div>

                    <div>
                      <h4 className="font-sans text-lg font-bold text-[var(--ink-primary)]">
                        {exp.position}
                      </h4>
                      <p className="font-mono text-xs font-semibold text-[var(--ink-secondary)]">
                        {exp.organization}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                        {exp.timeline}
                      </p>
                    </div>

                    <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {exp.summary}
                    </p>

                    <div>
                      <p className="font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                        Responsibilities
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {exp.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-2 font-sans text-xs leading-relaxed text-[var(--ink-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--ink-primary)]"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t-2 border-[var(--border-default)] pt-3.5">
                    {exp.technologies.map((tech) => (
                      <TechTag key={tech}>{tech}</TechTag>
                    ))}
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

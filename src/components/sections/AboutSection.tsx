import React from "react";
import {
  EditorialHighlightLead,
  HardwareSpecFrame,
  HighlightMark,
  IconExternal,
  SectionHeading,
  SectionReveal,
  SurfaceCard,
  TechTag,
} from "@/components/ui";
import { PERSONAL_INFO } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 sm:py-20"
    >
      <SectionReveal>
        <SectionHeading
          indexCode="01 // ABOUT ME"
          id="about-heading"
          title="SYSTEMS THINKING FROM THE DATA LAYER UP"
        />

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.28fr_0.92fr] lg:gap-10">
          <SurfaceCard className="space-y-5">
            <EditorialHighlightLead>
              I study Computer Science at Universitas Gadjah Mada and enjoy
              understanding{" "}
              <HighlightMark>how software systems behave internally</HighlightMark>
              : how state stays consistent under concurrency, how bytes move
              across sockets, and how{" "}
              <HighlightMark>backend architectures hold up in production</HighlightMark>.
            </EditorialHighlightLead>

            <div className="space-y-4 font-sans text-base leading-[1.65] text-[var(--ink-secondary)]">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p key={index} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-t-2 border-[var(--border-default)] pt-5">
              <p className="mb-3 font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                Core Areas of Focus
              </p>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_INFO.areasOfInterest.map((area) => (
                  <TechTag key={area}>{area}</TechTag>
                ))}
              </div>
            </div>
          </SurfaceCard>

          <div className="space-y-5">
            <HardwareSpecFrame
              code="ID // HMY-UGM"
              title="Personal Information"
              rows={[
                { label: "University", value: PERSONAL_INFO.university },
                { label: "Major", value: PERSONAL_INFO.major },
                { label: "Location", value: PERSONAL_INFO.location },
                { label: "GPA", value: PERSONAL_INFO.gpa },
                {
                  label: "GitHub",
                  value: (
                    <a
                      href={PERSONAL_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-primary)] underline decoration-2 underline-offset-4 hover:bg-[var(--highlight-mark)]"
                    >
                      <span>{PERSONAL_INFO.githubHandle}</span>
                      <IconExternal size={13} />
                    </a>
                  ),
                },
              ]}
            />

            <SurfaceCard variant="muted" className="space-y-2">
              <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                How I Approach Engineering Problems
              </p>
              <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                Start with the data model and failure modes first, define clear
                API and wire contracts before writing handlers, and verify edge
                cases through automated tests and local fault simulation.
              </p>
            </SurfaceCard>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import {
  Button,
  FilterTabGroup,
  IconExternal,
  IconFileSpec,
  IconGitHub,
  LinkButton,
  SectionHeading,
  SectionReveal,
  SpecModal,
  StatusBadge,
  SurfaceCard,
  SystemSchematic,
  TechTag,
  TextInput,
} from "@/components/ui";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

type FilterValue = "all" | ProjectCategory;

export function ProjectsSection() {
  const [category, setCategory] = useState<FilterValue>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSpec, setActiveSpec] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        category === "all" || project.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.overview,
        project.problem,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, searchQuery]);

  const flagshipList = filteredProjects.filter(
    (p) => p.featuredTier === "flagship"
  );
  const archiveList = filteredProjects.filter(
    (p) => p.featuredTier === "archive"
  );

  const counts = useMemo(
    () => ({
      all: PROJECTS.length,
      distributed: PROJECTS.filter((p) => p.category === "distributed").length,
      backend: PROJECTS.filter((p) => p.category === "backend").length,
      "cloud-web3": PROJECTS.filter((p) => p.category === "cloud-web3").length,
    }),
    []
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 sm:py-20"
    >
      <SectionReveal>
        <SectionHeading
          indexCode="03 // FEATURED PROJECTS"
          id="projects-heading"
          title="SYSTEM ARCHITECTURE / CASE DOSSIERS"
          subtitle="Selected backend, distributed networking, cloud deployment, and smart-contract reconciliation projects documented by the problem solved and the engineering choices underneath."
        />

        <div className="mt-8 grid items-end gap-4 border-2 border-[var(--border-default)] bg-[var(--surface-card)] p-4 shadow-[var(--shadow-interactive)] sm:p-5 lg:grid-cols-[1fr_18rem]">
          <div>
            <p className="mb-2 font-mono text-xs font-bold tracking-wider text-[var(--ink-secondary)] uppercase">
              Filter by Engineering Domain
            </p>
            <FilterTabGroup
              ariaLabel="Filter projects by engineering domain"
              value={category}
              onChange={setCategory}
              options={[
                { value: "all", label: "All Systems", count: counts.all },
                {
                  value: "distributed",
                  label: "Distributed & P2P",
                  count: counts.distributed,
                },
                {
                  value: "backend",
                  label: "Backend & APIs",
                  count: counts.backend,
                },
                {
                  value: "cloud-web3",
                  label: "Cloud & Web3",
                  count: counts["cloud-web3"],
                },
              ]}
            />
          </div>

          <TextInput
            id="project-keyword-filter"
            label="Filter by Stack or Keyword"
            placeholder="e.g. Go, mTLS, Prisma, TCP..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {filteredProjects.length === 0 && (
          <SurfaceCard variant="muted" className="mt-8 space-y-3 text-center">
            <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
              NO MATCHING SYSTEM DOSSIERS
            </p>
            <p className="mx-auto max-w-[52ch] font-sans text-sm text-[var(--ink-secondary)]">
              No projects matched the active domain filter ({category}) and
              keyword (&quot;{searchQuery}&quot;). Clear the filter to view all{" "}
              {PROJECTS.length} documented projects.
            </p>
            <div className="pt-1">
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setCategory("all");
                  setSearchQuery("");
                }}
              >
                Reset Project Filters
              </Button>
            </div>
          </SurfaceCard>
        )}

        {flagshipList.length > 0 && (
          <div className="mt-10 space-y-8">
            {flagshipList.map((project, index) => (
              <article
                key={project.id}
                className="border-2 border-[var(--border-default)] bg-[var(--surface-card)] shadow-[var(--shadow-surface)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border-default)] bg-[var(--surface-elevated)] px-5 py-4 text-[var(--ink-primary)] sm:px-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold">
                      {`SYS-0${index + 1} // ${project.year}`}
                    </span>
                    <StatusBadge
                      tone={
                        project.status === "Completed"
                          ? "completed"
                          : "in-progress"
                      }
                    >
                      {project.status}
                    </StatusBadge>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--border-default)] bg-[var(--surface-card)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[1.22fr_0.98fr]">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-sans text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 font-sans text-base leading-relaxed text-[var(--ink-primary)]">
                        {project.overview}
                      </p>
                    </div>

                    <div className="border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-3.5">
                      <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                        Problem Being Solved
                      </p>
                      <p className="mt-1.5 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.problem}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                        {project.status === "In Development"
                          ? "Implemented Technical Approach (Verified in Repo)"
                          : "Technical Approach"}
                      </p>
                      <ul className="mt-2 space-y-2">
                        {project.technicalApproach.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 inline-block h-2 w-2 shrink-0 bg-[var(--ink-primary)]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Keep proposed roadmap items visually distinct from verified repository code. */}
                    {project.plannedDirections &&
                      project.plannedDirections.length > 0 && (
                        <div className="border-2 border-dashed border-[var(--border-default)] bg-[var(--surface-canvas)] p-3.5">
                          <p className="font-mono text-xs font-bold tracking-wider text-[var(--status-warning)] uppercase">
                            Planned Technical Direction (Not Yet Implemented)
                          </p>
                          <ul className="mt-1.5 space-y-1">
                            {project.plannedDirections.map((item) => (
                              <li
                                key={item}
                                className="font-mono text-xs text-[var(--ink-secondary)]"
                              >
                                - {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>

                  <div className="flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      {project.schematicKind && (
                        <SystemSchematic kind={project.schematicKind} />
                      )}

                      <div className="border-2 border-[var(--border-default)] bg-[var(--surface-canvas)] p-3.5">
                        <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                          My Contribution
                        </p>
                        <p className="mt-1.5 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {project.contribution}
                        </p>
                      </div>

                      <div>
                        <p className="mb-2 font-mono text-xs font-bold tracking-wider text-[var(--ink-secondary)] uppercase">
                          Technologies Used
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <TechTag key={tech}>{tech}</TechTag>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 border-t-2 border-[var(--border-default)] pt-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setActiveSpec(project)}
                        >
                          <IconFileSpec size={15} />
                          <span>Inspect Full Spec</span>
                        </Button>

                        {project.repoUrl ? (
                          <LinkButton
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="secondary"
                            size="sm"
                          >
                            <IconGitHub size={15} />
                            <span>GitHub Repo</span>
                            <IconExternal size={13} />
                          </LinkButton>
                        ) : (
                          <span className="inline-flex min-h-[44px] items-center border-2 border-dashed border-[var(--border-default)] bg-[var(--surface-muted)] px-3 font-mono text-xs text-[var(--ink-secondary)]">
                            {project.repoNote ?? "Private repository"}
                          </span>
                        )}

                        {project.liveUrl && (
                          <LinkButton
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="secondary"
                            size="sm"
                          >
                            <span>Live Demo</span>
                            <IconExternal size={13} />
                          </LinkButton>
                        )}
                      </div>
                      {project.repoUrl && project.repoNote && (
                        <p className="font-mono text-xs text-[var(--ink-muted)]">
                          Note: {project.repoNote}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {archiveList.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 font-mono text-xs font-bold tracking-widest text-[var(--ink-secondary)] uppercase">
              ADDITIONAL BACKEND / NETWORKING PROJECTS
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {archiveList.map((project) => (
                <SurfaceCard
                  key={project.id}
                  as="article"
                  className="flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-default)] pb-3">
                      <span className="font-mono text-xs font-bold text-[var(--ink-secondary)]">
                        {project.year}
                      </span>
                      <StatusBadge
                        tone={
                          project.status === "Completed"
                            ? "completed"
                            : "in-progress"
                        }
                      >
                        {project.status}
                      </StatusBadge>
                    </div>

                    <h4 className="font-sans text-xl font-bold text-[var(--ink-primary)]">
                      {project.title}
                    </h4>

                    <p className="font-sans text-sm leading-relaxed text-[var(--ink-primary)]">
                      {project.overview}
                    </p>

                    <div className="border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-3">
                      <p className="font-mono text-[11px] font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                        Problem &amp; Approach
                      </p>
                      <p className="mt-1 font-sans text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {project.problem} {project.technicalApproach[0]}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <TechTag key={tech}>{tech}</TechTag>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 border-t-2 border-[var(--border-default)] pt-4">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setActiveSpec(project)}
                    >
                      <IconFileSpec size={14} />
                      <span>Inspect Spec</span>
                    </Button>

                    {project.repoUrl && (
                      <LinkButton
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="sm"
                      >
                        <IconGitHub size={14} />
                        <span>GitHub Repo</span>
                        <IconExternal size={12} />
                      </LinkButton>
                    )}
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </div>
        )}
      </SectionReveal>

      <SpecModal
        open={Boolean(activeSpec)}
        onClose={() => setActiveSpec(null)}
        code={activeSpec ? `DOSSIER // ${activeSpec.year} // ${activeSpec.status}` : "DOSSIER"}
        title={activeSpec?.title ?? "Project Specification"}
      >
        {activeSpec && (
          <div className="space-y-5">
            <p className="font-sans text-sm leading-relaxed text-[var(--ink-primary)]">
              {activeSpec.overview}
            </p>

            {activeSpec.schematicKind && (
              <SystemSchematic kind={activeSpec.schematicKind} />
            )}

            <div className="border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-3.5">
              <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                Problem Context
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeSpec.problem}
              </p>
            </div>

            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                Technical Implementation
              </p>
              <ul className="mt-2 space-y-2">
                {activeSpec.technicalApproach.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-2 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 inline-block h-2 w-2 shrink-0 bg-[var(--ink-primary)]"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeSpec.plannedDirections && (
              <div className="border-2 border-dashed border-[var(--border-default)] p-3.5">
                <p className="font-mono text-xs font-bold tracking-wider text-[var(--status-warning)] uppercase">
                  Planned Exploration (Unimplemented)
                </p>
                <ul className="mt-1.5 space-y-1 font-mono text-xs text-[var(--ink-secondary)]">
                  {activeSpec.plannedDirections.map((dir) => (
                    <li key={dir}>- {dir}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                My Contribution
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeSpec.contribution}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeSpec.technologies.map((tech) => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--border-default)] pt-4">
              {activeSpec.repoUrl ? (
                <LinkButton
                  href={activeSpec.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  <IconGitHub size={15} />
                  <span>Open GitHub Repository</span>
                  <IconExternal size={13} />
                </LinkButton>
              ) : (
                <span className="font-mono text-xs text-[var(--ink-secondary)]">
                  {activeSpec.repoNote ?? "Private repository"}
                </span>
              )}

              <Button
                variant="secondary"
                size="sm"
                onClick={() => setActiveSpec(null)}
              >
                Close Spec
              </Button>
            </div>
          </div>
        )}
      </SpecModal>
    </section>
  );
}

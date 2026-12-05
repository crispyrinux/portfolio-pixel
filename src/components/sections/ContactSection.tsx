"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Button,
  HardwareSpecFrame,
  IconCheck,
  IconExternal,
  IconFileSpec,
  IconGitHub,
  IconLinkedIn,
  IconLocationPin,
  IconMail,
  LinkButton,
  PixelMosaicDivider,
  SectionReveal,
  SelectField,
  SpecModal,
  SurfaceCard,
  TextArea,
  TextInput,
} from "@/components/ui";
import { PERSONAL_INFO } from "@/data/portfolio";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [topic, setTopic] = useState("Backend Engineering / Internship");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedStatus, setSubmittedStatus] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Please enter your name so I know who is reaching out.";
    }
    if (!senderEmail.trim() || !senderEmail.includes("@")) {
      nextErrors.email = "Please enter a valid email address for replies.";
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        "Please include at least a brief note (10+ characters) on what we would discuss.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedStatus(null);
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${topic} - from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nReply Email: ${senderEmail.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSubmittedStatus(
      `Prepared email draft to ${PERSONAL_INFO.email} in your mail client.`
    );
  };

  return (
    <>
      <PixelMosaicDivider variant="canvas-to-yellow" />

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-[var(--surface-elevated)] py-14 text-[var(--ink-primary)] sm:py-20"
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <SectionReveal>
            <p className="font-mono text-xs font-bold tracking-widest uppercase">
              06 // CONTACT
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.1] font-bold"
            >
              Have an interesting problem to solve?
            </h2>
            <p className="mt-4 max-w-[62ch] font-mono text-sm leading-relaxed sm:text-base">
              I&apos;m always interested in discussing engineering, exploring
              new technologies, and collaborating on meaningful software
              projects.
            </p>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-5">
                <HardwareSpecFrame
                  code="DIRECT // CHANNELS"
                  title="Verified Contact Endpoints"
                  accentHeader={false}
                  rows={[
                    {
                      label: "Email",
                      value: (
                        <a
                          href={`mailto:${PERSONAL_INFO.email}`}
                          className="break-all font-semibold underline decoration-2 underline-offset-4 hover:bg-[var(--highlight-mark)]"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                      ),
                    },
                    {
                      label: "GitHub",
                      value: (
                        <a
                          href={PERSONAL_INFO.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4 hover:bg-[var(--highlight-mark)]"
                        >
                          <span>github.com/{PERSONAL_INFO.githubHandle}</span>
                          <IconExternal size={13} />
                        </a>
                      ),
                    },
                    {
                      label: "LinkedIn",
                      value: (
                        <a
                          href={PERSONAL_INFO.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4 hover:bg-[var(--highlight-mark)]"
                        >
                          <span>hammam-muhammad-yazid</span>
                          <IconExternal size={13} />
                        </a>
                      ),
                    },
                    {
                      label: "Location",
                      value: (
                        <span className="inline-flex items-center gap-1.5">
                          <IconLocationPin size={14} />
                          <span>{PERSONAL_INFO.location}</span>
                        </span>
                      ),
                    },
                  ]}
                />

                <div className="flex flex-wrap gap-3">
                  <LinkButton
                    href={`mailto:${PERSONAL_INFO.email}`}
                    variant="ink"
                  >
                    <IconMail size={15} />
                    <span>Email Directly</span>
                  </LinkButton>

                  <Button variant="secondary" onClick={handleCopyEmail}>
                    {copiedEmail ? <IconCheck size={15} /> : <IconMail size={15} />}
                    <span>{copiedEmail ? "Copied Address" : "Copy Email"}</span>
                  </Button>

                  <LinkButton
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                  >
                    <IconLinkedIn size={15} />
                    <span>LinkedIn</span>
                    <IconExternal size={13} />
                  </LinkButton>

                  {PERSONAL_INFO.resumeUrl ? (
                    <LinkButton
                      href={PERSONAL_INFO.resumeUrl}
                      variant="secondary"
                      download
                    >
                      <IconFileSpec size={15} />
                      <span>Download Resume</span>
                    </LinkButton>
                  ) : (
                    <Button
                      variant="secondary"
                      onClick={() => setResumeOpen(true)}
                    >
                      <IconFileSpec size={15} />
                      <span>Resume / CV</span>
                    </Button>
                  )}
                </div>
              </div>

              <SurfaceCard>
                <h3 className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                  Compose Engineering Inquiry
                </h3>
                <p className="mt-1 font-sans text-xs text-[var(--ink-secondary)]">
                  Validates fields locally and opens a pre-formatted draft to{" "}
                  {PERSONAL_INFO.email}.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextInput
                      id="contact-name"
                      label="Your Name"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      error={errors.name}
                    />
                    <TextInput
                      id="contact-email"
                      type="email"
                      label="Reply Email"
                      placeholder="email@example.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      error={errors.email}
                    />
                  </div>

                  <SelectField
                    id="contact-topic"
                    label="Discussion Topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    options={[
                      {
                        value: "Backend Engineering / Internship",
                        label: "Backend Engineering / Internship Opportunity",
                      },
                      {
                        value: "Distributed Systems Collaboration",
                        label: "Distributed Systems / Open-Source Collaboration",
                      },
                      {
                        value: "Project Architecture Discussion",
                        label: "Project or Architecture Discussion",
                      },
                    ]}
                  />

                  <TextArea
                    id="contact-message"
                    label="Message"
                    rows={4}
                    placeholder="Outline the system, role, or technical problem you would like to discuss..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    error={errors.message}
                  />

                  {submittedStatus && (
                    <div
                      role="status"
                      className="flex items-center gap-2 border-2 border-[var(--status-success)] bg-[var(--surface-muted)] px-3 py-2 font-mono text-xs font-semibold text-[var(--status-success)]"
                    >
                      <IconCheck size={14} />
                      <span>{submittedStatus}</span>
                    </div>
                  )}

                  <Button type="submit" variant="primary" className="w-full sm:w-auto">
                    <IconMail size={15} />
                    <span>Prepare Email Message</span>
                  </Button>
                </form>
              </SurfaceCard>
            </div>
          </SectionReveal>
        </div>
      </section>

      <footer className="border-t-2 border-[var(--border-default)] bg-[var(--surface-card)] py-6 text-[var(--ink-primary)]">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-4 font-mono text-xs sm:px-6">
          <div>
            <span className="font-bold">{PERSONAL_INFO.name}</span>{" "}
            <span className="text-[var(--ink-secondary)]">
              ({PERSONAL_INFO.role} / UGM Computer Science)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#home"
              className="font-semibold underline decoration-2 underline-offset-4 hover:bg-[var(--highlight-mark)]"
            >
              Back to Top
            </a>
            <Link
              href="/styleguide"
              className="font-semibold underline decoration-2 underline-offset-4 hover:bg-[var(--highlight-mark)]"
            >
              Design System (/styleguide)
            </Link>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold underline decoration-2 underline-offset-4 hover:bg-[var(--highlight-mark)]"
            >
              <IconGitHub size={13} />
              <span>@{PERSONAL_INFO.githubHandle}</span>
            </a>
          </div>
        </div>
      </footer>

      <SpecModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        code="CV-SPEC // PLACEHOLDER"
        title="Curriculum Vitae & Engineering Summary"
      >
        <div className="space-y-4">
          <div className="border-2 border-[var(--border-default)] bg-[var(--surface-muted)] p-3.5 font-mono text-xs leading-relaxed text-[var(--ink-primary)]">
            {PERSONAL_INFO.resumePlaceholderNote}
          </div>
          <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
            Need the latest PDF copy right away? Send a quick request to{" "}
            <a
              href={`mailto:${PERSONAL_INFO.email}?subject=Resume%20Request%20-%20Hammam%20Muhammad%20Yazid`}
              className="font-mono font-semibold text-[var(--ink-primary)] underline decoration-2 underline-offset-4"
            >
              {PERSONAL_INFO.email}
            </a>
            .
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <LinkButton
              href={`mailto:${PERSONAL_INFO.email}?subject=Resume%20Request%20-%20Hammam%20Muhammad%20Yazid`}
              variant="primary"
              size="sm"
            >
              Request PDF via Email
            </LinkButton>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setResumeOpen(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </SpecModal>
    </>
  );
}

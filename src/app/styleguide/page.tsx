"use client";

import React, { useState } from "react";
import {
  Button,
  CheckboxField,
  EditorialHighlightLead,
  FilterTabGroup,
  HardwareSpecFrame,
  HighlightMark,
  IconExternal,
  IconFileSpec,
  IconGitHub,
  IconNodeMesh,
  IconServerStack,
  LinkButton,
  PixelCursorTrail,
  PixelMosaicDivider,
  PixelSpeechCallout,
  SegmentedMeter,
  SelectField,
  SpecModal,
  StatusBadge,
  SurfaceCard,
  SystemSchematic,
  TechTag,
  TextArea,
  TextInput,
  ThemeToggle,
  TopologyGraph,
  VoxelCourierCanvas,
} from "@/components/ui";
import { ENGINEERING_INTERESTS, PERSONAL_INFO } from "@/data/portfolio";

interface SwatchSpec {
  token: string;
  hexLabel: string;
  darkHexLabel: string;
  role: string;
  sampleInk?: "primary" | "on-primary" | "on-sky" | "light";
}

const SWATCHES: SwatchSpec[] = [
  { token: "--surface-canvas", hexLabel: "#F4F8FB", darkHexLabel: "#101826", role: "Main page canvas (AA >= 16.6:1)", sampleInk: "primary" }, // audit-ignore
  { token: "--surface-card", hexLabel: "#FFFFFF", darkHexLabel: "#182338", role: "Primary spec panel & callout surface (AA >= 14.7:1)", sampleInk: "primary" }, // audit-ignore
  { token: "--surface-elevated", hexLabel: "#FFF15C", darkHexLabel: "#22324F", role: "Poster canary hero / elevated panel", sampleInk: "primary" }, // audit-ignore
  { token: "--surface-sky-band", hexLabel: "#61B8E3", darkHexLabel: "#1B3B5A", role: "Poster sky-blue atmospheric band (AA >= 8.3:1)", sampleInk: "on-sky" }, // audit-ignore
  { token: "--surface-muted", hexLabel: "#E3EEF6", darkHexLabel: "#141E30", role: "Inset wells & diagram backdrops", sampleInk: "primary" }, // audit-ignore
  { token: "--accent-primary", hexLabel: "#FFF15C", darkHexLabel: "#FFF15C", role: "Primary hardware CTA fill (15.87:1)", sampleInk: "on-primary" }, // audit-ignore
  { token: "--accent-primary-hover", hexLabel: "#F5E038", darkHexLabel: "#F5E038", role: "Primary CTA hover fill (13.77:1)", sampleInk: "on-primary" }, // audit-ignore
  { token: "--highlight-mark", hexLabel: "#FEF6A1", darkHexLabel: "#263B5C", role: "Editorial inline highlighter strip", sampleInk: "primary" }, // audit-ignore
  { token: "--ink-primary", hexLabel: "#141408", darkHexLabel: "#F4F8FB", role: "Headlines, prose, and primary pixel strokes", sampleInk: "light" }, // audit-ignore
  { token: "--ink-secondary", hexLabel: "#2F3B4C", darkHexLabel: "#BAC8DC", role: "Supporting descriptions & labels (AA >= 9.2:1)", sampleInk: "light" }, // audit-ignore
  { token: "--border-default", hexLabel: "#141408", darkHexLabel: "#8DA4C4", role: "2px crisp structural frame (AA >= 6.9:1)", sampleInk: "light" }, // audit-ignore
  { token: "--focus-ring", hexLabel: "#0F5C8C", darkHexLabel: "#FFF15C", role: "3px visible keyboard focus outline", sampleInk: "light" }, // audit-ignore
  { token: "--status-success", hexLabel: "#176B3A", darkHexLabel: "#4ADE80", role: "Completed / verified status signal", sampleInk: "light" }, // audit-ignore
  { token: "--status-warning", hexLabel: "#8A5A00", darkHexLabel: "#FBBF24", role: "In-development status signal", sampleInk: "light" }, // audit-ignore
  { token: "--status-danger", hexLabel: "#B81D13", darkHexLabel: "#F87171", role: "Validation alert & error state", sampleInk: "light" }, // audit-ignore
];

export default function StyleguidePage() {
  const [activeDomain, setActiveDomain] = useState<"all" | "distributed" | "backend" | "cloud">("all");
  const [endpointValue, setEndpointValue] = useState("127.0.0.1:4001");
  const [invalidInput, setInvalidInput] = useState("http://missing-tls-port");
  const [selectedProtocol, setSelectedProtocol] = useState("mtls-tcp");
  const [verifyHash, setVerifyHash] = useState(true);
  const [notesValue, setNotesValue] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  React.useEffect(() => {
    const sync = () => {
      setIsDarkTheme(document.documentElement.getAttribute("data-theme") === "dark");
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-dvh bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <header className="sticky top-0 z-40 border-b-2 border-[var(--border-default)] bg-[var(--surface-card)]">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="border-2 border-[var(--border-default)] bg-[var(--accent-primary)] px-2.5 py-1 font-display text-xs font-bold text-[var(--accent-on-primary)]">
              STYLEGUIDE
            </span>
            <span className="hidden font-mono text-xs font-semibold text-[var(--ink-secondary)] sm:inline">
              DESIGN.md + design-tokens.css // Gate 2 Verification
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="bg-[var(--surface-elevated)] pt-10 pb-8 text-[var(--ink-primary)] sm:pt-14 sm:pb-10">
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
            <p className="font-mono text-xs font-bold tracking-widest uppercase">
              01 // THEME HEADER &amp; ATMOSPHERE BANNER
            </p>
            <h1 className="mt-3 font-display text-[clamp(1.75rem,4vw,3rem)] leading-[1.1] font-bold">
              DAYLIGHT PIXEL-EDITORIAL / SYSTEMS SPEC SHEET
            </h1>
            <p className="mt-4 max-w-[65ch] font-mono text-sm leading-relaxed sm:text-base">
              Visual system for {PERSONAL_INFO.name}: translating the reference
              poster&apos;s canary yellow block, stepped pixel-mosaic horizon,
              sky-blue atmospheric band, inline highlighter strips, and crisp 2px
              callout frames into an engineering-focused backend portfolio.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <StatusBadge tone="in-progress">DIAL: ENERGY 3 / RHYTHM 3 / MOTION 2</StatusBadge>
              <StatusBadge tone="completed">WCAG AA VERIFIED</StatusBadge>
            </div>
          </div>
        </section>

        <PixelMosaicDivider variant="yellow-to-sky" />

        <div className="bg-[var(--surface-sky-band)] py-5 text-[var(--ink-on-sky)]">
          <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-4 font-mono text-xs font-bold sm:px-6">
            <span>ATMOSPHERIC TRANSITION // POSTER CANARY -&gt; DAYLIGHT SKY -&gt; CLOUD SPEC CANVAS</span>
            <span>ZERO BLUR SHADOWS // 0PX CRISP GEOMETRY</span>
          </div>
        </div>

        <PixelMosaicDivider variant="sky-to-canvas" />

        <div className="mx-auto max-w-[1120px] space-y-16 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-16">
          <section aria-labelledby="sec-colors" className="space-y-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest text-[var(--ink-secondary)] uppercase">
                02 // SEMANTIC COLOR SWATCHES &amp; CONTRAST PROOF
              </p>
              <h2
                id="sec-colors"
                className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold"
              >
                TOKEN PALETTE / LIVE INK READABILITY
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SWATCHES.map((sw) => (
                <div
                  key={sw.token}
                  className="flex flex-col justify-between border-2 border-[var(--border-default)] bg-[var(--surface-card)] shadow-[var(--shadow-interactive)]"
                >
                  <div
                    className="flex min-h-[96px] flex-col justify-between border-b-2 border-[var(--border-default)] p-4"
                    style={{ backgroundColor: `var(${sw.token})` }}
                  >
                    <span
                      className={`font-mono text-xs font-bold ${
                        sw.sampleInk === "light"
                          ? "text-[var(--surface-card)]"
                          : sw.sampleInk === "on-primary"
                            ? "text-[var(--accent-on-primary)]"
                            : sw.sampleInk === "on-sky"
                              ? "text-[var(--ink-on-sky)]"
                              : "text-[var(--ink-primary)]"
                      }`}
                    >
                      {sw.sampleInk === "light"
                        ? "Contrast Surface Sample"
                        : "Primary Ink Sample (Aa 01)"}
                    </span>
                    {sw.sampleInk === "primary" && (
                      <span className="font-sans text-xs text-[var(--ink-secondary)]">
                        Secondary ink metadata readability check
                      </span>
                    )}
                  </div>
                  <div className="space-y-1 p-3.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs font-bold">
                      <span>{sw.token}</span>
                      <span className="text-[var(--ink-secondary)]">
                        {isDarkTheme ? sw.darkHexLabel : sw.hexLabel}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-[var(--ink-secondary)]">
                      {sw.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="sec-type" className="space-y-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest text-[var(--ink-secondary)] uppercase">
                03 // TYPOGRAPHY SCALE &amp; PAIRING SPECIMEN
              </p>
              <h2
                id="sec-type"
                className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold"
              >
                SILKSCREEN + IBM PLEX SANS + IBM PLEX MONO
              </h2>
            </div>

            <SurfaceCard className="space-y-6">
              <div className="border-b-2 border-[var(--border-default)] pb-5">
                <p className="font-mono text-xs font-semibold text-[var(--ink-secondary)] uppercase">
                  Hero Display // Silkscreen 700 // clamp(1.875rem, 4.2vw, 3.25rem)
                </p>
                <p className="mt-2 font-display text-[clamp(1.875rem,4.2vw,3.25rem)] leading-[1.1] font-bold">
                  DISTRIBUTED SYSTEMS / BACKEND ARCHITECTURE
                </p>
              </div>

              <div className="grid gap-5 border-b-2 border-[var(--border-default)] pb-5 md:grid-cols-3">
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--ink-secondary)] uppercase">
                    H1 // Silkscreen 700
                  </p>
                  <p className="mt-2 font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.15] font-bold">
                    SYSTEM DOSSIERS
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--ink-secondary)] uppercase">
                    H2 // Silkscreen 700
                  </p>
                  <p className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] leading-[1.2] font-bold">
                    EXPERIENCE LOG
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--ink-secondary)] uppercase">
                    H3 // IBM Plex Sans 700
                  </p>
                  <p className="mt-2 font-sans text-xl leading-[1.3] font-bold">
                    Decentralized P2P File Sharing Engine
                  </p>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <p className="mb-2 font-mono text-xs font-semibold text-[var(--ink-secondary)] uppercase">
                    Body Prose // IBM Plex Sans 400 // 16px (max 65ch)
                  </p>
                  <p className="max-w-[65ch] font-sans text-base leading-[1.6] text-[var(--ink-primary)]">
                    Timed logic competitions require strict state transitions,
                    concurrent submission handling without race conditions, and
                    immediate session feedback across participating teams.
                    PostgreSQL transactions enforce single-write grading
                    integrity while Redis and WebSockets broadcast state updates.
                  </p>
                </div>

                <div>
                  <p className="mb-2 font-mono text-xs font-semibold text-[var(--ink-secondary)] uppercase">
                    Editorial Mono Lead + Inline Poster Highlighter
                  </p>
                  <EditorialHighlightLead>
                    Files are partitioned into{" "}
                    <HighlightMark>deterministic 512 KB chunks</HighlightMark>{" "}
                    over Mutual TLS 1.3 so interrupted peer sessions resume with{" "}
                    <HighlightMark>zero redundant re-downloads</HighlightMark>.
                  </EditorialHighlightLead>
                </div>
              </div>
            </SurfaceCard>
          </section>

          <section aria-labelledby="sec-surfaces" className="space-y-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest text-[var(--ink-secondary)] uppercase">
                04 // SURFACE, BORDER, SHADOW &amp; ASSET MECHANICS
              </p>
              <h2
                id="sec-surfaces"
                className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold"
              >
                PANELS, ELEVATION / CRISP SCHEMATICS
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <SurfaceCard variant="card">
                <p className="font-mono text-xs font-bold uppercase">
                  Default Surface / Card
                </p>
                <p className="mt-2 font-sans text-sm text-[var(--ink-secondary)]">
                  Uses --surface-card, 2px solid --border-default, 0px radius,
                  and 6px 6px 0 zero-blur pixel offset shadow.
                </p>
              </SurfaceCard>

              <SurfaceCard variant="elevated">
                <p className="font-mono text-xs font-bold uppercase">
                  Elevated / Canary Poster Callout
                </p>
                <p className="mt-2 font-sans text-sm">
                  Uses --surface-elevated for high-priority focal callouts while
                  keeping 15.87:1 primary ink readability.
                </p>
              </SurfaceCard>

              <SurfaceCard variant="selected" selectedLabel="SELECTED DOSSIER">
                <p className="font-mono text-xs font-bold uppercase">
                  Active / Selected Dossier Frame
                </p>
                <p className="mt-2 font-sans text-sm text-[var(--ink-secondary)]">
                  Uses 3px --border-strong frame plus top signal tag to mark
                  active architecture nodes or featured specs.
                </p>
              </SurfaceCard>

              <SurfaceCard variant="muted">
                <p className="font-mono text-xs font-bold uppercase">
                  Muted Inset Well (Zero Shadow)
                </p>
                <p className="mt-2 font-sans text-sm text-[var(--ink-secondary)]">
                  Flat --surface-muted container with zero shadow so elevation
                  stays reserved for primary surfaces (R-12).
                </p>
              </SurfaceCard>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <SystemSchematic kind="p2p-chunks" />
              <SystemSchematic kind="competition-ws" />
            </div>
          </section>

          <section aria-labelledby="sec-kit" className="space-y-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest text-[var(--ink-secondary)] uppercase">
                05 // INTERACTIVE COMPONENT KIT MATRIX (SRC/COMPONENTS/UI/)
              </p>
              <h2
                id="sec-kit"
                className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold"
              >
                CONTROLS, FORMS, DIALOGS / REFERENCE SPECIALS
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <SurfaceCard className="space-y-6">
                <div>
                  <h3 className="font-mono text-xs font-bold tracking-wider uppercase">
                    Button Hierarchy (Hover, Press, Focus-Visible, Disabled)
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <Button variant="primary">
                      <IconServerStack size={15} />
                      <span>Inspect Dossier</span>
                    </Button>
                    <Button variant="ink">Poster Ink Action</Button>
                    <Button variant="secondary">
                      <IconGitHub size={15} />
                      <span>View Source</span>
                    </Button>
                    <Button variant="ghost">Read Protocol Spec</Button>
                    <Button variant="primary" disabled>
                      Deployment Locked
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-bold tracking-wider uppercase">
                    Filter Tab Group (Keyboard &amp; Aria-Pressed)
                  </h3>
                  <FilterTabGroup
                    ariaLabel="Sample architecture filter"
                    className="mt-3"
                    value={activeDomain}
                    onChange={setActiveDomain}
                    options={[
                      { value: "all", label: "All Systems", count: 8 },
                      { value: "distributed", label: "Distributed / P2P", count: 2 },
                      { value: "backend", label: "Backend APIs", count: 4 },
                      { value: "cloud", label: "Cloud & Web3", count: 2 },
                    ]}
                  />
                </div>

                <div>
                  <h3 className="font-mono text-xs font-bold tracking-wider uppercase">
                    Status Badges, Tech Tags &amp; Segmented Stage Meter
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <StatusBadge tone="completed">Completed</StatusBadge>
                    <StatusBadge tone="in-progress">In Development</StatusBadge>
                    <StatusBadge tone="sky">Active Role</StatusBadge>
                    <TechTag>Go 1.24</TechTag>
                    <TechTag>PostgreSQL</TechTag>
                    <TechTag>mTLS 1.3</TechTag>
                  </div>
                  <SegmentedMeter
                    className="mt-4"
                    label="Chunk Manifest Verification"
                    activeSegments={6}
                    totalSegments={8}
                    statusText="6 / 8 chunks verified (SHA-256)"
                  />
                </div>

                <div className="border-t-2 border-[var(--border-default)] pt-4">
                  <h3 className="font-mono text-xs font-bold tracking-wider uppercase">
                    Accessible Native Dialog Primitive
                  </h3>
                  <p className="mt-1 font-sans text-xs text-[var(--ink-secondary)]">
                    Traps Tab focus inside, closes with Escape or backdrop click,
                    and restores focus to the trigger button.
                  </p>
                  <Button
                    className="mt-3"
                    variant="secondary"
                    onClick={() => setModalOpen(true)}
                  >
                    <IconFileSpec size={15} />
                    <span>Open Architecture Spec Modal</span>
                  </Button>
                </div>
              </SurfaceCard>

              <SurfaceCard className="space-y-4">
                <h3 className="font-mono text-xs font-bold tracking-wider uppercase">
                  Form Controls &amp; Validation States (44px Min Height, 16px Input)
                </h3>

                <TextInput
                  id="sg-peer-endpoint"
                  label="Peer Node Endpoint"
                  value={endpointValue}
                  onChange={(e) => setEndpointValue(e.target.value)}
                  helperText="IPv4:Port endpoint used when local mDNS multicast is unavailable."
                />

                <TextInput
                  id="sg-invalid-endpoint"
                  label="Validation Error Specimen"
                  value={invalidInput}
                  onChange={(e) => setInvalidInput(e.target.value)}
                  error="Expected host:port format for Mutual TLS 1.3 TCP handshake (e.g. 192.168.1.50:4001)."
                />

                <SelectField
                  id="sg-transport-select"
                  label="Transport Layer"
                  value={selectedProtocol}
                  onChange={(e) => setSelectedProtocol(e.target.value)}
                  options={[
                    { value: "mtls-tcp", label: "TCP + Mutual TLS 1.3 (Implemented)" },
                    { value: "quic-planned", label: "QUIC Multiplexed Streams (Planned)" },
                    { value: "ws-redis", label: "WebSocket + Redis Pub/Sub" },
                  ]}
                />

                <TextArea
                  id="sg-inquiry-notes"
                  label="Engineering Notes"
                  rows={3}
                  placeholder="Describe the backend problem, workload constraints, or collaboration scope..."
                  value={notesValue}
                  onChange={(e) => setNotesValue(e.target.value)}
                />

                <CheckboxField
                  id="sg-verify-sha"
                  label="Enforce per-chunk SHA-256 verification before commit"
                  checked={verifyHash}
                  onChange={setVerifyHash}
                />
              </SurfaceCard>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <PixelSpeechCallout
                kicker="OBSERVED COMPONENT // PIXEL SPEECH CALLOUT"
                speaker="Architecture Principle"
                speakerRole="Derived from the reference poster's stepped speech bubble"
              >
                Every wire frame carries a 5-byte big-endian header (4-byte
                payload length + 1-byte opcode) so stream boundaries stay
                deterministic over raw TCP sockets.
              </PixelSpeechCallout>

              <HardwareSpecFrame
                code="UGM // CS-2026"
                title="Personal System Profile"
                rows={[
                  { label: "Engineer", value: PERSONAL_INFO.name },
                  { label: "Institution", value: `${PERSONAL_INFO.major}, ${PERSONAL_INFO.university}` },
                  { label: "Academic GPA", value: PERSONAL_INFO.gpa },
                  { label: "Location", value: `${PERSONAL_INFO.location} (${PERSONAL_INFO.timezone})` },
                ]}
              />
            </div>

            <div className="pt-2">
              <p className="mb-3 font-mono text-xs font-bold tracking-wider uppercase">
                Derived Specimen // Interactive Architecture Topology Graph
              </p>
              <TopologyGraph nodes={ENGINEERING_INTERESTS} />
            </div>

            <div className="pt-2">
              <p className="mb-3 font-mono text-xs font-bold tracking-wider uppercase">
                3D Specimen // Voxel Packet-Courier (Three.js + Blender GLB)
              </p>
              <VoxelCourierCanvas mode="specimen" />
            </div>

            <div className="pt-2">
              <p className="mb-3 font-mono text-xs font-bold tracking-wider uppercase">
                WebGL Pointer Specimen // Pixel Signal Trail (Quantized Bayer Dither)
              </p>
              <PixelCursorTrail mode="specimen" />
            </div>
          </section>

          <section aria-labelledby="sec-composition" className="space-y-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest text-[var(--ink-secondary)] uppercase">
                06 // MINI-SECTION COMPOSITION TEST
              </p>
              <h2
                id="sec-composition"
                className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold"
              >
                REALISTIC FLAGSHIP DOSSIER COMPOSITION
              </h2>
            </div>

            <div className="border-2 border-[var(--border-default)] bg-[var(--surface-card)] shadow-[var(--shadow-surface)]">
              <div className="border-b-2 border-[var(--border-default)] bg-[var(--surface-elevated)] px-5 py-4 text-[var(--ink-primary)] sm:px-8 sm:py-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge tone="in-progress">In Development</StatusBadge>
                    <span className="font-mono text-xs font-bold">
                      SYS-DOSSIER 01 // DISTRIBUTED SYSTEMS
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold">GO 1.24 + mTLS 1.3</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold sm:text-2xl">
                  DECENTRALIZED P2P FILE SHARING
                </h3>
              </div>

              <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
                <div className="space-y-4">
                  <EditorialHighlightLead>
                    Direct node-to-node file transfer in Go using{" "}
                    <HighlightMark>persistent Ed25519 peer identities</HighlightMark>
                    , Mutual TLS 1.3 encryption, and{" "}
                    <HighlightMark>crash-resilient 512 KB chunk staging</HighlightMark>{" "}
                    without central coordination.
                  </EditorialHighlightLead>

                  <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Verified implementation includes binary protocol framing,
                    local mDNS peer discovery, SHA-256 manifest validation, and
                    an embedded SSE telemetry UI. Wide-area DHT routing and QUIC
                    transport remain explicitly marked on the planned roadmap.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <TechTag>Go</TechTag>
                    <TechTag>TCP Sockets</TechTag>
                    <TechTag>Ed25519</TechTag>
                    <TechTag>mTLS 1.3</TechTag>
                    <TechTag>mDNS</TechTag>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button variant="primary" onClick={() => setModalOpen(true)}>
                      <IconNodeMesh size={15} />
                      <span>Inspect Wire Protocol</span>
                    </Button>
                    <LinkButton
                      href="https://github.com/crispyrinux/p2p-file-sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                    >
                      <IconGitHub size={15} />
                      <span>GitHub Repository</span>
                      <IconExternal size={13} />
                    </LinkButton>
                  </div>
                </div>

                <div className="space-y-4">
                  <SystemSchematic kind="p2p-chunks" />
                  <PixelSpeechCallout
                    tailPosition="none"
                    kicker="HONEST STATUS GUARDRAIL"
                  >
                    Implemented: TCP mTLS 1.3, 512 KB SHA-256 chunking, bitfield
                    resume, mDNS. Planned next: DHT routing &amp; QUIC streams.
                  </PixelSpeechCallout>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SpecModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        code="WIRE-SPEC // 0x10-0x21"
        title="P2P Binary Framing & Staging Architecture"
      >
        <div className="space-y-4">
          <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
            Each message on the authenticated TLS 1.3 TCP stream starts with a
            4-byte big-endian uint32 payload length followed by a 1-byte message
            opcode: Ping/Pong (0x01/0x02), ManifestRequest/Response (0x10/0x11),
            and ChunkRequest/Response (0x20/0x21).
          </p>
          <SystemSchematic kind="p2p-chunks" />
          <div className="flex justify-end pt-2">
            <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>
              Confirm &amp; Close
            </Button>
          </div>
        </div>
      </SpecModal>
    </div>
  );
}

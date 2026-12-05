# DESIGN.md: Hammam Muhammad Yazid Portfolio

## 1. Visual Theme & Atmosphere
- **Archetype / Reference Identity:** Daylight Pixel-Editorial Poster & Tactile Systems Spec Sheet (derived from the uploaded Tamagotchi pixel-etymology poster).
- **Design Read:** Reading this as: personal engineering portfolio for technical recruiters, senior backend engineers, and hiring managers, in a daylight pixel-editorial poster and technical schematic language, dial `ENERGY 3 / RHYTHM 3 / MOTION 2`.
- **Emotional Tone & Audience:** Built for engineers and hiring managers evaluating a Backend & Distributed Systems developer. Instead of the cliché dark-purple SaaS or fake-macOS-terminal developer template, it pairs sunny high-clarity editorial poster craft (canary yellow, daylight sky blue, crisp cloud surfaces) with rigorous 1px/2px pixel-stepped system schematics, protocol frames, and clean typographic hierarchy.
- **Spatial Rhythm & Density:** Structured `1120px` max-width technical grid with varied section compositions (`RHYTHM 3`), `64px-96px` desktop vertical section cadence (`40px-56px` on mobile), and `24px-32px` internal panel padding so pixel display headings breathe above long-form architectural prose.
- **Lighting & Materiality:** Crisp flat print ink (`#141408`) over bright cloud-white spec sheets (`#FFFFFF`), daylight sky bands (`#61B8E3`), and canary signal blocks (`#FFF15C`), anchored by zero-blur hard pixel offset shadows (`4px 4px 0` and `6px 6px 0`) and stepped pixel-mosaic dividers. Optional Night Horizon mode (`[data-theme="dark"]`) shifts the canvas to the reference poster's deep horizon navy (`#101826`) while preserving full WCAG AA contrast.

### Explicit One-Line Decision Reasons (`antislop` R-31)
- **Color:** Extracted directly from the reference poster's canary yellow (`#FFF15C`), daylight sky blue (`#61B8E3`), cloud white (`#F4F8FB`), and pitch pixel ink (`#141408`) to give a systems portfolio an unmistakable daylight print identity within a strict 2-core + 1-accent budget (`R-29`).
- **Layout:** Section compositions vary (`RHYTHM 3`) across poster split-hero, editorial 2-column narrative, stepped milestone timeline, deep architectural dossier cards, domain matrix, and interactive node graph so content weight drives structure (`R-05`, `R-14`).
- **Typography:** `Silkscreen` captures the reference poster's wide stepped-pixel headlines, `IBM Plex Sans` keeps multi-paragraph backend case studies effortless to scan, and `IBM Plex Mono` echoes the poster's monospace callout bubbles and protocol labels (`R-06`).
- **Spacing:** Generous outer section cadence paired with compact `8px` grid increments inside spec tables separates high-level narrative from dense system metadata.
- **Framing & Elevation:** Hard `0px`-blur offset shadows and `2px` crisp borders reserve elevation strictly for interactive controls and primary spec panels (`R-12`).
- **Diagrams & Icons:** Custom `shape-rendering="crispEdges"` pixel-stepped SVG schematics depict actual P2P nodes, TCP/WebSocket flows, and database layers rather than decorative stock icons (`R-04`, `R-22`).
- **Theme Toggle:** Daylight Poster is the primary brand identity matching the visual reference, paired with a fully verified Night Horizon toggle derived from the poster's navy lower edge (`R-21`, `R-34`).

---

## 2. Color Tokens & State Derivation

Map all colors to the semantic custom properties in `design-tokens.css`. Never use raw hex codes inside components.

### Light Mode (`:root` - Daylight Poster Default)

| Token | Hex | Role & Usage Rules |
| :--- | :--- | :--- |
| `--surface-canvas` | `#F4F8FB` | Main daylight cloud-tinted page canvas (`17.35:1` with `--ink-primary`) |
| `--surface-card` | `#FFFFFF` | Crisp white spec panel and pixel callout bubble surface (`18.53:1` with `--ink-primary`) |
| `--surface-elevated` | `#FFF15C` | Poster canary yellow hero zone, inline highlighter spans, and focal callout headers (`15.87:1` with `--ink-primary`) |
| `--surface-muted` | `#E3EEF6` | Sky-mist inset wells, architecture diagram backdrops, inactive filter tabs |
| `--surface-sky-band` | `#61B8E3` | Reference poster sky-blue atmospheric band and pixel-mosaic transition tiles (`8.36:1` with `--ink-primary`) |
| `--ink-primary` | `#141408` | Pitch pixel ink for headlines, body text, and primary schematic strokes |
| `--ink-secondary` | `#2F3B4C` | Supporting descriptions, responsibilities, and metadata (`10.63:1` on canvas, `11.35:1` on card) |
| `--ink-muted` | `#536275` | Non-essential timestamps and decorative grid coordinates (`5.83:1` on canvas) |
| `--ink-on-sky` | `#141408` | Crisp text/labels rendered over `--surface-sky-band` (`8.36:1` in Daylight, `#F4F8FB` at `10.6:1` in Night Horizon) |
| `--accent-primary` | `#FFF15C` | Primary CTA fill and active filter state |
| `--accent-primary-hover` | `#F5E038` | Warm Tamagotchi-gold hover fill for primary CTAs (`13.77:1` with `--accent-on-primary`) |
| `--accent-on-primary` | `#141408` | Crisp dark text/icon on `--accent-primary` (`15.87:1` contrast) |
| `--accent-secondary` | `#61B8E3` | Secondary thematic accent for active topology nodes, status blocks, and segmented meters |
| `--highlight-mark` | `#FEF6A1` | Editorial inline phrase highlighter strip directly from the reference poster |
| `--border-default` | `#141408` | Universal `2px` crisp structural frame (`17.35:1` non-text contrast on canvas) |
| `--border-strong` | `#141408` | `3px` emphasized/selected dossier border |
| `--focus-ring` | `#0F5C8C` | High-contrast deep sky `:focus-visible` outline (`6.9:1` on canvas) |
| `--status-danger` | `#B81D13` | Validation error & alert state (derived from the reference stopwatch red hand) |
| `--status-warning` | `#8A5A00` | Planned / In-Development engineering status indicator |
| `--status-success` | `#176B3A` | Completed / Verified system status indicator |

### Night Horizon Mode (`[data-theme="dark"]` - Optional Toggle)
- `--surface-canvas`: `#101826` | `--surface-card`: `#182338` | `--surface-elevated`: `#22324F` | `--surface-muted`: `#141E30` | `--surface-sky-band`: `#1B3B5A`
- `--ink-primary`: `#F4F8FB` (`16.66:1` on canvas) | `--ink-secondary`: `#BAC8DC` (`9.27:1` on card) | `--ink-muted`: `#8FA2BD`
- `--accent-primary`: `#FFF15C` | `--accent-primary-hover`: `#F5E038` | `--accent-on-primary`: `#141408` (`15.87:1`)
- `--highlight-mark`: `#2A3F5F` | `--border-default`: `#8DA4C4` (`6.8:1` on canvas) | `--border-strong`: `#FFF15C` | `--focus-ring`: `#FFF15C`

### State Derivation Formula
- **Hover:** Translate interactive controls `-2px, -2px` and expand hard offset shadow from `4px 4px 0` to `6px 6px 0` over `120ms`; shift primary button fill from `--accent-primary` to `--accent-primary-hover`.
- **Active / Pressed:** Translate `+2px, +2px` and collapse offset shadow to `1px 1px 0` for tactile hardware button feedback.
- **Focus (`:focus-visible`):** `3px solid var(--focus-ring)` with `outline-offset: 2px`; never `outline: none` without this replacement.
- **Disabled:** `opacity: 0.55`, `box-shadow: none`, `cursor: not-allowed`, dashed `2px` border.

---

## 3. Typography System

Mapped to Google Fonts loaded once in Next.js `app/layout.tsx` via `next/font/google`:

- **Display / Headings (`--font-display`):** `"Silkscreen"`, monospace
  - Character: Wide, geometric stepped-pixel display uppercase matching `ЭТИМОЛОГИЯ` and `ЭВОЛЮЦИЯ ПИКСЕЛЬНОЙ ЖИЗНИ` in the reference poster.
- **Body & Long-Form Prose (`--font-body`):** `"IBM Plex Sans"`, system-ui, sans-serif
  - Character: Engineered grotesque with clear technical legibility for multi-sentence problem/architecture descriptions.
- **Monospace / Callouts & Specs (`--font-mono`):** `"IBM Plex Mono"`, ui-monospace, monospace
  - Character: Echoes the reference poster's monospace editorial paragraphs, speech-bubble notes, timestamps, and protocol tags.

| Tier | Font Token | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `--font-display` | `clamp(1.875rem, 4.2vw, 3.25rem)` | `700` | `1.1` | `0.01em` | Hero name / primary system statement |
| **H1** | `--font-display` | `clamp(1.5rem, 3vw, 2.25rem)` | `700` | `1.15` | `0.01em` | Page / detail headers |
| **H2** | `--font-display` | `clamp(1.25rem, 2.4vw, 1.75rem)` | `700` | `1.2` | `0.01em` | Major section headers |
| **H3** | `--font-body` | `clamp(1.0625rem, 1.5vw, 1.25rem)` | `700` | `1.3` | `-0.01em` | Project titles, role titles |
| **Body** | `--font-body` | `1rem` (`16px`) | `400` | `1.6` | `0` | Case-study and bio copy (`max-width: 65ch`) |
| **Editorial Mono** | `--font-mono` | `0.9375rem` (`15px`) | `400` | `1.6` | `0` | Highlighted summary blocks & callout bubbles |
| **UI / Control** | `--font-mono` | `0.875rem` (`14px`) | `600` | `1.2` | `0.02em` | Buttons, nav links, filter tabs, form labels |
| **Micro / Spec** | `--font-mono` | `0.75rem` (`12px`) | `600` | `1.35` | `0.04em` | Timeline dates, status tags, stack chips |

---

## 4. Surface, Texture & Signature Assets Strategy

### A. Code-Native Surfaces & Effects (CSS / Inline SVG)
- **Stepped Pixel-Mosaic Section Divider:** Pure SVG/CSS `16px` square pixel blocks interlocking `--surface-elevated` (`#FFF15C`), `--surface-sky-band` (`#61B8E3`), and `--surface-canvas` (`#F4F8FB`), directly reproducing the horizontal transition in the reference poster with zero raster image weight.
- **Edge Pixel Cluster Trim:** Subtle marginal stepped pixel blocks on wide viewports (`>= 1024px`) framing the hero poster header, hidden cleanly on mobile so content gets full viewport width.
- **Inline Highlighter Spans (`.mark-highlight`):** Crisp `0px`-radius `--highlight-mark` background strips (`padding: 0.05em 0.3em`) on key architectural phrases inside monospace lead paragraphs.
- **Pixel Callout Frame:** `2px solid var(--border-default)` crisp `0px`-radius container with stepped pixel corner notches or `4px 4px 0` hard ink shadow and optional pixel pointer tail for engineering notes.
- **Pixel Signal Cursor Trail (`PixelCursorTrail`):** Desktop-only fine-pointer WebGL Catmull-Rom ribbon rendered with a quantized `4px` 4x4 Bayer dither shader and 1-bit pixel square/`+` sparks, dynamically colored from CSS tokens (`--accent-secondary`, `--accent-primary`, `--ink-primary`) and skipped automatically on touch devices or `prefers-reduced-motion: reduce`.

### B. External / Generated Media Strategy
- **Media Type:** Code-native `shape-rendering="crispEdges"` technical SVG schematics (P2P DHT ring, Go worker concurrency lanes, AWS EC2 rehosting topology, WebSocket grading pipeline) plus a bespoke Blender-modeled 3D `Voxel Packet-Courier` (`public/models/voxel-packet-courier.glb`, `395 KB`, canary/ink/white voxel sprite with translucent sky-glass pixel wings and cradled 512 KB data cube) driven by Three.js scroll choreography (`VoxelCourierCanvas`). No unverified project screenshots or AI-generated portraits.
- **Profile / Identity Treatment:** Clean typographic pixel monogram / system node badge (`HMY // SYS-ENG`) unless the user supplies a real photograph (`antislop` R-23).
- **Locked Art-Direction Prompt (only if user later authorizes bespoke pixel illustrations):**
  > `Crisp 1-bit and 4-color retro editorial pixel art icon on flat canary yellow (#FFF15C) or sky blue (#61B8E3) ground, strict 1px pitch-black (#141408) stepped pixel outline, pure white (#FFFFFF) interior fill with warm gold (#DFB42A) detail, zero anti-aliasing, zero neon glow, zero gradients.`

---

## 5. Observed Reference Components

1. **`PixelMosaicDivider`:** Interlocking horizontal row of `16px` square pixel tiles transitioning between canary yellow (`--surface-elevated`), sky blue (`--surface-sky-band`), and cloud canvas (`--surface-canvas`).
2. **`PixelSpeechCallout`:** Stepped-corner crisp white rectangular callout box with `2px` `#141408` pixel frame and monospace annotation text, adapted for concise architectural takeaways and system notes.
3. **`EditorialHighlightLead`:** Monospace summary paragraph where 1-2 core engineering phrases sit over sharp rectangular `--highlight-mark` strips rather than bold/italic clutter.
4. **`HardwareSpecFrame`:** Tactile framed specimen window (inspired by the poster's framed Tamagotchi viewport and stopwatch diagram) used to house compact personal metadata (`UGM / CS / GPA 3.77`) and live system schematics.

---

## 6. Component Grammar (Derivation Rules for ALL Unseen Components)

- **Container & Panel Law:** All cards, project dossiers, modals, and skill matrices use `--surface-card`, `2px solid var(--border-default)`, `border-radius: var(--radius-surface)` (`0px` crisp stepped/square corners), and `24px-32px` desktop padding (`18px-20px` mobile).
- **Elevation & Shadow Law:** Zero-blur hard pixel offset shadows only: `--shadow-surface` (`6px 6px 0 var(--border-default)`) for primary dossiers and modals; `--shadow-interactive` (`4px 4px 0 var(--border-default)`) for buttons and interactive cards; `none` for secondary inset tables and muted wells (`R-12`).
- **Corner Radius Law:** `--radius-surface: 0px`, `--radius-control: 0px`, `--radius-badge: 0px`. Crisp pixel-aligned geometry everywhere; pill shapes (`rounded-full`) are strictly forbidden.
- **Button Hierarchy Law:**
  - *Primary:* `--accent-primary` fill, `--accent-on-primary` `--font-mono` `600` text, `2px solid var(--border-default)`, `min-height: 44px`, `4px 4px 0` hard shadow, physical `-2px` hover lift / `+2px` press shift.
  - *Secondary:* `--surface-card` fill, `--ink-primary` text, `2px solid var(--border-default)`, `min-height: 44px`, `4px 4px 0` shadow.
  - *Ghost / Inline Link:* `--ink-primary` `--font-mono` underlined link (`text-underline-offset: 4px`, `2px` decoration thickness) with hover background highlight `--highlight-mark`.
- **Form & Input Law:** Visible `--font-mono` label above every input; `--surface-card` fill, `2px solid var(--border-default)`, `0px` radius, `min-height: 44px`, `16px` font size to prevent mobile zoom; inline error state uses `--status-danger` border plus explicit text + icon message underneath.
- **Progress, Meter & Badge Law:** Rectangular `0px`-radius status tags (`Completed`, `In Development`, `2026`) with `1.5px solid var(--border-default)` and semantic icon/marker (never percentage skill bars, never glowing AI pills).
- **Iconography Law:** Crisp pixel-aligned or `2px` square-cap geometric SVG icons (`16px` / `20px`) paired with text labels or `aria-hidden="true"` when decorative. No emoji icons.
- **Motion Law (`MOTION 2`):** `120ms-180ms` `cubic-bezier(0.2, 0, 0, 1)` transform/opacity transitions only; zero infinite float/pulse loops; instant static rendering under `prefers-reduced-motion: reduce`.

---

## 7. UX, Layout & Stack Guardrails
- **Detected / Target Stack:** `nextjs` (App Router, TypeScript, Tailwind CSS v4 mapped to `design-tokens.css`).
- **Responsive Reflow (`antislop-layoutmobile`):** Three intentional layout states across narrow mobile (`< 640px`), tablet/small-laptop (`640px-1023px`), and desktop (`>= 1024px`). Fluid typography via `clamp()`, `auto` / `dvh` heights (never clipping `100vh`), compact sticky header (`56px` mobile) with labeled `Menu` drawer button, and `>= 44x44px` touch targets with `>= 8px` spacing.
- **Accessibility & Stack Rules (`ui-ux-pro-max` + `antislop-human`):**
  - Native `<dialog>` for project architecture deep-dives and styleguide modal previews: move focus inside on open, trap `Tab`/`Shift+Tab`, close on `Escape`, and restore focus to the opener button.
  - Load `Silkscreen`, `IBM Plex Sans`, and `IBM Plex Mono` once in root `layout.tsx` via `next/font/google` CSS variables to prevent layout shift (`CLS < 0.1`).
  - Interactive filterable sections (Project domain filter, Engineering Interests topology inspector) include explicit empty/filtered states and keyboard-operable controls (`R-27`, `R-32`).

---

## 8. Banned Patterns (Anti-Drift & Anti-Slop)

- No raw hex, `rgb()`, `hsl()`, or `oklch()` literals in component or page files (all colors must live in `design-tokens.css`).
- No default Tailwind palette classes (`bg-slate-*`, `text-gray-*`, `border-zinc-*`, `bg-indigo-*`, `bg-blue-*`, `text-purple-*`).
- No soft shadow or blur shadow utilities (`shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`).
- No glassmorphism or backdrop-blur utilities (`backdrop-blur-*`).
- No gradient backgrounds or multi-color SaaS text gradients (`bg-gradient-to-*`, `linear-gradient`).
- No pill or rounded-full buttons, badges, or cards (`rounded-full`, `rounded-xl`, `rounded-2xl`).
- No fake macOS terminal traffic-light windows, fake percentage skill bars, fabricated metrics/URLs, em dashes (`—`) in agent-authored copy, or emoji used as UI icons.

---
name: disposabl-taste-brand
description: Choose and execute a distinct $1B-grade visual identity for a Disposabl product or game, covering the palette and font matrix, token system, atmosphere, Exact's visual capabilities, brand voice, iconography, motion, and platform-native styling (iOS 27, iPhone Duo, macOS 27, Material 3 Expressive).
---

# Disposabl Taste and Brand

Read `disposabl.json` and the Studio brief. Use brand assets or references the **user** supplied. The generated starter's colors, fonts, and layout are never an identity to honor. [R0](../disposabl-studio/SKILL.md#r0--the-scaffold-is-plumbing-never-design)

Benchmark against the best: Linear for workspaces, Stripe and Vercel for landing pages and developer products, Apple for consumer and native polish. Every rule below is measurable, and Visual QA enforces it.

## Choose an aesthetic world

The content and its emotional job decide the world. Write one sentence that links the world to the user's job.

| Product and feeling | World | Composition and materials |
| --- | --- | --- |
| Developer infrastructure, cloud, API · precise and powerful | Luminous Terminal | Dark ground, glowing accent light, mono data, grid structure, glass chrome, live telemetry. |
| B2B SaaS, finance, analytics · credible and fast | Swiss Precision with Depth | Strict grid, strong left alignment, tabular data, tonal surface ramps, crisp shadows. |
| Video, audio, design, 3D tools · immersive and exact | Obsidian Workstation | True-dark panels, dense instrument readouts, multi-track structure, accent kept for playhead, selection, and live states. |
| Consumer, health, lifestyle · warm and confident | Soft Spatial | Large rounded planes, layered translucent surfaces, expressive photography or illustration, springy motion. |
| Editorial, learning, commerce, travel · curious and composed | Modern Editorial | Serif display, chapter pacing, framed artwork, asymmetric columns. |
| Arcade and casual play · energetic | Kinetic Toybox | Bold silhouettes, layered scenery, squash and settle, stable readable controls. |

Test the direction against the busiest real screen (8 records, long names, an error) before you commit.

## R4 · Palette and font matrix

Agents converge on the same look unless something forces them apart. **Route every new app through this matrix.**

### Route by domain, then by app-name hash

Replace `your-app-slug` with the actual app slug.

```sh
SLUG=your-app-slug bun -e 'let h=2166136261;for(const c of process.env.SLUG)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;console.log("palette slot",h%4,"font slot",(h>>>8)%4)'
```

| Domain | Palette slots 0–3 | Font slots 0–3 |
| --- | --- | --- |
| Developer infrastructure, cloud, API, CLI, data | P0 · P1 · P2 · P11 | F0 · F1 · F7 · F8 |
| B2B SaaS, analytics, finance, ops | P3 · P4 · P6 · P5 | F2 · F3 · F0 · F11 |
| Creative pro tools | P0 · P8 · P10 · P6 | F4 · F9 · F10 · F7 |
| Consumer, health, lifestyle, social | P9 · P5 · P3 · P7 | F3 · F9 · F8 · F4 |
| Editorial, learning, commerce, travel | P4 · P10 · P7 · P9 | F5 · F6 · F11 · F2 |
| AI agents and copilots | P8 · P1 · P6 · P2 | F8 · F0 · F4 · F1 |
| Games (UI chrome; world art drives the rest) | taken from the world palette | F9 · F4 · F10 · F8 |

**Cross-app separation.** Before committing, read the palettes of every other app in the repo (their `app.forma` files and briefs). If the accent hue, or a chromatic ground hue, is within **40°** of another app's, or the palette index matches, advance to the next slot in your row. Record the slot, the archetype, and any deviation with a one-line reason in the brief.

### 12 palette archetypes

Hues are OKLCH degrees. Compute the final values yourself and write them only into your own `app.forma`. Never copy values from another app or from any skill.

| # | Archetype | Ground | Accent hue | Secondary or glow | Default scheme |
| --- | --- | --- | --- | --- | --- |
| P0 | Obsidian · Electric Cyan | cool near-black, chroma ≤ 0.02 | 190° | mint 155° glow | dark-first |
| P1 | Midnight · Signal Orange | deep navy 245° | 35° | sky 215° | dark-first |
| P2 | Graphite · Volt Yellow | neutral graphite | 95° | red-orange 25° | dark-first |
| P3 | Ink · Coral | ink blue 230° | 15° | aqua 185° | dark-first |
| P4 | Porcelain · Ultramarine | cool white, chroma ≤ 0.01 | 262°, saturated, never indigo-violet | vermilion 30° signal | light-first |
| P5 | Concrete · Electric Emerald | neutral mid-light gray | 158° | orchid 320° | light-first |
| P6 | Slate · Magenta | blue slate 250° | 345° | cyan 200° | dark-first |
| P7 | Deep Teal · Saffron | dark teal 195° | 75° | rose 10° | dark-first |
| P8 | Charcoal · Fuchsia→Tangerine | warm-neutral charcoal | 350°→50° gradient | electric blue 240° | dark-first |
| P9 | Snow · Aqua Mint | blue-white 230° | 175° | coral 25° | light-first |
| P10 | Aubergine · Champagne Gold | plum 320° | 85° | rose 0° | dark-first |
| P11 | Carbon · Hot Red | pure neutral black | 25° | steel blue 245° | dark-first |

Every palette ships both schemes, or records a fixed scheme in the brief. Body ink on the ground reaches at least 7:1, secondary ink at least 4.5:1, and the accent on its surface at least 3:1.

### 12 font pairs

Bundle only OFL or free-for-commercial-use files: `font "Family" = "assets/fonts/<file>.ttf"`. Ship only the weights you use.

| # | Display | Text | Data or mono |
| --- | --- | --- | --- |
| F0 | Geist | Geist | Geist Mono |
| F1 | Space Grotesk | IBM Plex Sans | JetBrains Mono |
| F2 | Satoshi | Satoshi | IBM Plex Mono |
| F3 | Manrope | Manrope | Fira Code |
| F4 | Clash Display | General Sans | Commit Mono |
| F5 | Fraunces | Source Sans 3 | Source Code Pro |
| F6 | Instrument Serif | Instrument Sans | JetBrains Mono |
| F7 | Cabinet Grotesk | Switzer | Commit Mono |
| F8 | Sora | Hanken Grotesk | Martian Mono |
| F9 | Unbounded | Onest | DM Mono |
| F10 | Syne | Figtree | Spline Sans Mono |
| F11 | Newsreader | Public Sans | IBM Plex Mono |

### Banned as automatic defaults (Round-1 convergence)

- Warm beige, cream, or parchment grounds, such as the Round-1 `#faf8f3`, `#f4f4ec`, and `#f5f2e9`. Any light ground with a hue of 60–100° and visible chroma counts.
- Forest, olive, or lime as the default accent.
- **Bricolage Grotesque + DM Sans**, and Inter or a bare system font as the display face.
- Indigo or violet accents in the familiar SaaS `#6366f1` family.
- A three-color palette (one ground, one ink, one accent). It is flat by construction.

These are allowed only when the user supplies them.

### Token budget: 14 or more tokens in `app.forma`

The skeleton uses placeholders. Replace every `⟨…⟩` with values you computed from your archetype. Never paste the skeleton as it stands, and never put a literal value from a skill into an app.

```forma
forma brand

theme
  surface.ground = light-dark(⟨ground-light⟩, ⟨ground-dark⟩)
  surface.raised = light-dark(⟨raised-light⟩, ⟨raised-dark⟩)
  surface.overlay = light-dark(⟨overlay-light⟩, ⟨overlay-dark⟩)
  surface.sunken = light-dark(⟨sunken-light⟩, ⟨sunken-dark⟩)
  border.subtle = light-dark(⟨hairline-light⟩, ⟨hairline-dark⟩)
  border.strong = light-dark(⟨rule-light⟩, ⟨rule-dark⟩)
  ink.primary = light-dark(⟨ink-light⟩, ⟨ink-dark⟩) pair=surface.ground
  ink.secondary = light-dark(⟨ink2-light⟩, ⟨ink2-dark⟩) pair=surface.ground
  accent.primary = light-dark(⟨accent-light⟩, ⟨accent-dark⟩)
  accent.secondary = light-dark(⟨accent2-light⟩, ⟨accent2-dark⟩)
  accent.glow = ⟨glow⟩ scheme=fixed
  state.success = light-dark(⟨success-light⟩, ⟨success-dark⟩)
  state.warning = light-dark(⟨warning-light⟩, ⟨warning-dark⟩)
  state.danger = light-dark(⟨danger-light⟩, ⟨danger-dark⟩)
  state.info = light-dark(⟨info-light⟩, ⟨info-dark⟩)
  chart.series1 = ⟨chart1⟩ scheme=fixed
  chart.series2 = ⟨chart2⟩ scheme=fixed
  chart.series3 = ⟨chart3⟩ scheme=fixed
  chart.series4 = ⟨chart4⟩ scheme=fixed
  panel.dark = ⟨panel⟩ scheme=fixed
  ink.on-panel = ⟨panel-ink⟩ scheme=fixed
  ink.on-accent = ⟨on-accent⟩ scheme=fixed
```

The roles are: a 4-step surface ramp, 2 borders, 2 inks, primary and secondary accents, a glow, 4 semantic states, a 4-color chart palette, and fixed dark-panel tokens for code blocks, mockups, and media. Run `bun exact.mjs forma check .` and inspect both schemes.

## Commit Sheet

Write these into `.exact/studio-brief.md` before coding.

| Decision | Commit to |
| --- | --- |
| Palette | The slot, archetype, and final token values, plus the 40° separation check against the other apps in the repo. |
| Type | The font pair and exact scale steps, such as `72/48/32/20/16/14/12`. The hero display is at least 64px at 1440px, with tracking from −0.02em to −0.04em. |
| Signature moments | At least 3: the live hero mockup, one bento tile, and one workspace interaction (such as streaming logs, a timeline scrub, or the cost meter). |
| Layout gesture | One structural move that repeats, such as an angled section cut, an offset grid, or a rail plus inspector. |
| Atmosphere recipe | Hero and CTA lighting layers, the glass surfaces, and the section transitions. |
| Twist | One deliberate departure from the world's cliché. |

## R5 · Atmosphere and depth

**Gradients are lighting, never wallpaper.** The hero, the CTA band, and at least one more section each get **3 or more depth layers**:

1. **Light:** 2–3 `radial-gradient` glows tied to the accent and glow tokens, placed behind the product mockup.
2. **Structure:** a dot or line grid made with `repeating-linear-gradient`, faded with `mask-image`.
3. **Object:** the mockup or card, with stacked `box-shadow` (ambient plus key), a 1px highlight border, and lift on `:hover`.

Also required: a glass nav and inspector (`backdrop-filter`), at least one angled or masked section transition (`clip-path` or `mask-image`), and one display word with a gradient or dual-tone treatment on web. **Gate on `/`:** at least 6 gradient uses, at least 3 `box-shadow` uses, and at least 6 bespoke inline SVGs.

### Exact's native visual capabilities

| Capability | Exact surface | Use it for |
| --- | --- | --- |
| Layered gradients | `background-image` takes **up to 4** linear, radial, conic, or repeating gradients per box | Hero glow mesh, grid paper, CTA bands, accent fills |
| Masks | `mask-image` (one gradient) | Fading grid edges, fading a mockup into the page |
| Glass | `backdrop-filter="blur(…) saturate(…)"` | Sticky nav, inspector, command palette |
| Shapes | `clip-path="polygon(…)"` on boxes and SVG children | Angled section dividers, diagonal hero cuts, badges |
| Overprint | `mix-blend-mode` | Display type over art, tinted product shots |
| Elevation and states | Stacked `box-shadow`. `:hover` and `:focus-visible` blocks (`background-color`, `color`, `border-color`, `opacity`, `box-shadow`, `scale`) | Mockup elevation, card lift, focus rings |
| Vector art | Inline `svg` with `defs`, `linearGradient` and `radialGradient`, `use`, markers, and `currentcolor` paint. No `foreignObject` on native, so overlay ordinary boxes instead. | Diagrams, sparklines, charts, maps, integration marks, the logo |
| Layout | `display="grid"` with `grid-template-columns`, and `position="sticky"` | Bento grids, the 3-pane shell, KPI strips, sticky headers |
| Motion | Top-level `keyframes`, `-exact-spring(…)`, `-exact-layout-transition`, `-exact-exit-animation` | Staggered entrances, diagrams drawing in, log appends, row reorders |
| Fonts | `font "Family" = "assets/fonts/…"` declarations | The F-pair on every host |
| Web-only polish | `app.json` → `host.web.head` → `{ "link": { "rel": "stylesheet", "href": … } }` | Gradient-clipped text (`background-clip` is not native), subtle grain, `@media (hover: hover)` transforms, editorial details |

Gradients, masks, `clip-path`, shadows, SVG, grid, springs, and forma tokens lower to the UIKit, AppKit, Android, and desktop hosts. Everything in the web stylesheet needs a solid native fallback. Before using an attribute, confirm its grammar with `bun exact.mjs contract vocab <attribute>`. In Contract gradient stops, use bare Forma names such as `accent.secondary`. Exact also accepts `var(--accent.secondary)` with the dots preserved. Put each token's light and dark values in its Forma declaration. Define `shadow.ambient` and `shadow.key` in `app.forma` from your palette before using the composition below.

```contract
style Atmosphere
  position="absolute" top=0 left=0 right=0 bottom=0 background-image="radial-gradient(55% 45% at 70% 20%, accent.glow 0%, transparent 70%), radial-gradient(40% 40% at 10% 85%, accent.secondary 0%, transparent 70%)"

style GridPaper
  position="absolute" top=0 left=0 right=0 bottom=0 background-image="repeating-linear-gradient(0deg, transparent 0 47px, border.subtle 47px 48px), repeating-linear-gradient(90deg, transparent 0 47px, border.subtle 47px 48px)" mask-image="radial-gradient(70% 60% at 50% 30%, black 0%, transparent 100%)"

style Mockup
  position="relative" border-radius=16 background-color="surface.raised" border-width=1 border-style="solid" border-color="border.strong" box-shadow="0 2px 6px shadow.ambient, 0 40px 80px -24px shadow.key" transition="box-shadow 240ms ease"
  :hover
    box-shadow="0 2px 6px shadow.ambient, 0 56px 120px -24px accent.glow"

style GlassNav
  position="sticky" top=0 z-index=10 background-color="surface.overlay" backdrop-filter="blur(14px) saturate(1.3)"

style Bento
  display="grid" grid-template-columns="repeat(6, minmax(0, 1fr))" gap=16
```

### Exact's `web-look.md` defaults are for controls only

`recipes/web-look.md` says to leave the look native, write only an accent, and center a narrow column. That guidance **applies only to native form controls, alerts, and utility screens.** It **never** applies to marketing pages or rich multi-pane workspaces. Those are authored compositions that follow R1, R2, and R5.

## R6 · Copy and data realism

- Use concrete headlines with an object: "Boot a GPU sandbox in 900ms", not "Build it. Ship it."
- Product metrics inside seeded workspaces are **required and must reconcile**: totals match the rows, cost equals rate × hours, and deltas match the sparklines.
- Reject **invented social proof**: fake logos, named testimonials, funding claims, and awards.
- Action labels are precise verbs plus objects (`Deploy api-gateway`, `Apply Cut`). Errors name the failed operation and the next step.
- **Banned in UI chrome:** `Simulate`, `Sample`, `Preview workspace`, `not yet billed`, `No charges`, `mock`, and `demo`, plus the buzzwords "Unlock", "Supercharge", "Elevate", and "Seamless". Use emoji only as content. Use the translation catalog and test long strings.

## Identity and language

- Keep the user's name or brand. If the product is unnamed, choose a short, pronounceable working name, and treat legal availability as unknown.
- Write a promise with a concrete result and two voice rules that change choices ("Use the names people see in their terminal").
- Draw an original SVG mark: silhouette first, a deliberate optical center, consistent strokes, and few shapes. Check it at 16, 24, and 48px in both schemes and under the platform icon mask.
- Use `image "symbol:<role>"` for documented roles. For a branded symbol, use an `app.forma` icon token with an SVG fallback, because an Apple-only SF Symbol can render blank on web. Label every icon-only action.
- Use tabular numerals (`font-variant-numeric="tabular-nums"`) for money, durations, scores, and updating columns, with clear units and precision.

### Opaque App Icon Rule

iOS and App Store Connect **reject icons that have an alpha channel**. Export the brand SVG to a **1024×1024 opaque RGB PNG with zero alpha**, flattened onto a brand ground color, and derive every launcher size from it. On macOS, `sips -g hasAlpha icon.png` must report `no`. On macOS or Ubuntu, run this check on the exported file. PNG color type at byte offset 25 must be `2` (RGB). The check also rejects a transparency chunk.

```sh
bun -e 'const png = Buffer.from(await Bun.file(process.argv[1]).arrayBuffer()); if (png.length < 33 || png.toString("hex", 0, 16) !== "89504e470d0a1a0a0000000d49484452" || png[25] !== 2) throw new Error("Expected an RGB PNG"); for (let i = 8; i + 12 <= png.length; i += 12 + png.readUInt32BE(i)) if (png.toString("ascii", i + 4, i + 8) === "tRNS") throw new Error("PNG has transparency"); console.log("Opaque RGB PNG");' icon.png
```

Android adaptive-icon foreground layers may keep transparency. The iOS marketing icon may not.

## Visual rejection rules

### Banned compositions

- A centered hero → three identical icon cards → testimonial → CTA. Use the R1 grammar instead.
- A single-card or centered-column workspace. Use the R2 shell instead.
- Generic rounded cards on a flat gray ground, nested cards with repeated borders, or random blobs unrelated to the light source.
- "Get started for free" as the only hero CTA.
- A light, beige creative tool with three gray buttons.

### Reject at visual QA

- Starter UI remnants, placeholder art or copy, invented social proof, inconsistent metrics, decorative headings, unfinished default controls, or inconsistent type, spacing, alignment, or motion.
- Overflow, clipped or enlarged text, layout shift, obscured controls, or undersized or overlapping targets.
- Unreadable contrast (including over glass and art), invisible focus, confusing keyboard order, unnamed icons, color-only feedback, or click-through.
- A candidate that fails the Distinctiveness Pass, the numeric gates, or reduced motion. [Visual QA](../disposabl-visual-qa/SKILL.md#distinctiveness-pass)

## Depth, motion, and host conventions

- Use one lighting direction and one shadow language. Give overlays stronger separation than content groups.
- Motion clarifies cause and effect: an immediate press response, layout animation when a relationship changes, staggered section entrances, and diagrams that draw in. Keep frequent actions fast and motion interruptible.
- **Reduced motion:** drop parallax, shake, press scaling, and flashes. Keep state legible with a static change, text, or a restrained fade. Read the live `prefersReducedMotion` from `exactViewport()`, and drive the changed preference in QA.
- Use haptics for a threshold, a confirmation, or a hit, and keep them supplementary when they repeat.
- **iOS 27, iPhone Duo, and macOS 27.** Follow the latest Apple HIG: native **Liquid Glass** bars, sheets, menus, and arranged panes (iOS 27.1+). Reserve glass for the functional layer, and verify contrast and the fallback on older OS versions. **iPhone Duo is mandatory** whenever `ios` is enabled: follow `recipes/foldables.md`, with no controls on the hinge, split panes in book fold, and a bottom control deck in laptop fold. [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- **Android, latest Material 3 Expressive.** Bold hierarchy, expressive component shapes, tonal surface containers, adaptive large-screen and foldable panes, and purposeful motion. Use the host's navigation, system back, fields, and focus. Verify what Exact actually renders.
- **Windows and Linux.** Mouse, keyboard, resizing, visible focus, density suited to the work, and standard menu and selection behavior. Check a real window.
- **Web.** An editorial grid, semantic landmarks, responsive text measure, and the full R1 and R5 composition. Check pointer and keyboard input at 390px and at 1440px and wider.

## Exact translation adapter

Use `bun exact.mjs contract vocab <name>` and the SDK's `recipes/forma.md`, `recipes/theme.md`, `recipes/motion.md`, `recipes/foldables.md`, and `recipes/content-design.md`. Bespoke design lives in content, compositions, and tokens. Ordinary controls keep the host's behavior.

### Tokens and controls

- Put `app.forma` beside `app.contract`. Reference brand tokens by name (`background-color="surface.raised"`). Use `-exact-secondary-label` and `-exact-secondary-background` for system roles. Mark fixed colors `scheme=fixed`, and check `pair=` foregrounds.
- For grouped settings, use the host's adaptive appearance, with no custom backgrounds, borders, or radii on native controls:

```contract
component Settings
  state reminders = true
  state sounds = true
  action setReminders(on: bool)
    reminders = on
  action setSounds(on: bool)
    sounds = on
  view
    list listStyle="inset-grouped" appearance="auto"
      section
        row
          text "Reminders"
          input type="checkbox" switch checked=reminders change=setReminders aria-label="Reminders"
      section
        row
          text "Sounds"
          input type="checkbox" switch checked=sounds change=setSounds aria-label="Sounds"
```

- Use `buttonStyle="bordered-prominent"` for the native primary action. On a glass button, use `buttonStyle="glass"` or `buttonStyle="prominent-glass"`. On a custom container, use `backgroundMaterial="glass"`. **Never put `backgroundMaterial="glass"` and `buttonStyle` on the same node.** Check fallbacks on older OS versions and every enabled host.
- Use `dialog role="alertdialog"` with an accessible name for consequential confirmations, and `destructive=true` on the destructive button.

### Motion and haptics

- Declare `keyframes` at top level. Use `-exact-spring(stiffness, damping, mass)` as timing with no duration, for example `transition="translate -exact-spring(220, 24, 1)"`.
- Use `-exact-layout-transition="320ms ease"` and `-exact-exit-animation="leave 200ms ease-in both"` with a declared `leave` keyframe. The JS target requires literal exit and layout bindings.
- Use `-exact-press-haptic="selection"` for touch-down feedback, or `haptic("impact-light")` in an action.

### Keep browser-only patterns out of shared Contract

- Use admitted Exact attributes and named styles (`class=Style`). No Tailwind strings, responsive utility prefixes, arbitrary bracket classes, CSS framework imports, JSX, React handlers, DOM listeners, style-object spreads, or React Native camelCase styling.
- **Web marketing requires the brand stylesheet.** Link a bundled stylesheet through `app.json` → `host.web.head` with `rel="stylesheet"`, alongside `@font-face` support. Use it for gradient-clipped display text, grain, and hover transforms. Use the SDK's website recipe and head-tags guide for selectors and served asset paths. Route titles, descriptions, share images, and canonicals belong in each route's Contract `head`.

### Judge the rendered system

- Compare the full landing page, the populated workspace, and a secondary layout at real size against the named benchmark.
- Read the hierarchy in grayscale, then restore color and check the accent's purpose.
- Check the mark, icons, numerals, and image crops in each scheme. Drive a repeated interaction and its reversal, with and without reduced motion.
- Inspect the error, selected, and pressed treatments over real content, glass, and art.

Hand the captures to [disposabl-visual-qa](../disposabl-visual-qa/SKILL.md).

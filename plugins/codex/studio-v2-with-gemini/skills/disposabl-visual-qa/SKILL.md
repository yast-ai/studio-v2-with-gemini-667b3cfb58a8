---
name: disposabl-visual-qa
description: Render and drive the enabled Disposabl clients, capture full-page and workspace screenshots, run numeric quality gates and a blind benchmark score, playtest games, fix release-blocking defects, and repeat before handoff or push.
---

# Disposabl Visual QA

Read `disposabl.json` first. Limit this pass to the enabled clients among `web`, `ios`, `android`, `macos`, `linux`, and `windows`. Read the app's instructions and the Studio brief, and test the exact source that will ship. Apply [Taste and Brand](../disposabl-taste-brand/SKILL.md#visual-rejection-rules) and the gates below. **The author never grades their own work.** The gates are numeric, and the design score is blind.

## Render → capture → gate → critique → fix → re-verify

1. **Render** through the app's normal entry point on each enabled client. Wait for real data, auth, seeding, or stage entry. Note the build or revision.
2. **Capture** the matrix below. Open every capture and inspect the real pixels at target size.
3. **Gate.** Run the numeric gates. Any failure is a P0 or P1.
4. **Critique.** Run the blind benchmark score and the three inspection passes, and drive real interactions. Log reproduction steps and impact.
5. **Fix** P0 first, then P1, in the shared source when the issue is shared. Keep native behavior that already works.
6. **Re-verify.** Recapture under the same conditions, rerun the failed action and the paths into and out of it, and repeat on every host that shares the fix.

Keep evidence in the app's ignored `.exact/qa/`. Use a dedicated test account, and never capture secrets, personal data, or QA account names in a shipped screen.

## Capture matrix

| Surface | Required captures |
| --- | --- |
| Landing `/` (web) | **Full-page, scrolled to the end**, at **1440px** and **390px**, in both light and dark (or the recorded fixed scheme). |
| Primary workspace | **Populated** at 1440×900 in both schemes. Narrow at 390px (tabs, pushed detail, sheet). **Empty**, **error**, and **recovery** after Retry. Each intermediate state of one real verb (`provisioning → booting → running`). |
| Account surfaces | Sign-In, Account, API Keys, Consent, and Settings, all re-authored in the brand. |
| Secondary | Detail, settings, modal, confirmation, and `/pricing` and `/docs` at 1440px. |
| iOS | iOS 27 Simulator with chrome (`screenshot … window`). **iPhone Duo book fold and laptop fold**, with no control on the hinge and pane state kept across the posture change. |
| Android | Latest Android with **Material 3 Expressive** surfaces, system back, and an adaptive large-screen or foldable pane. |
| Desktop | Minimum usable and comfortably wide windows, with keyboard traversal. |
| Games | Title at cold launch (unscrolled) at **667×375**, **844×390**, **390×844**, and the unfolded Duo; gameplay in the busiest encounter, full-bleed, at the same sizes; each of the three **first-run tooltips** live over the world and after it dismisses; a finger-down frame showing the floating stick ring; pause (with **Visible Gamepad Pads** on and off); game over; stage clear; plus a **recorded playtest** on a phone. |

**Full-page capture.** Give the content wrapper that grows with the page `testId="page"`. `layout page` reports the wrapper's height. The web driver's screenshot captures the viewport, so measure at the normal viewport first and capture at the measured height. Repeat with light and dark and with `390x844` for the narrow viewport.

```sh
width=1440
viewport_height=900
scheme=dark
layout=$(bun exact.mjs agent web --size "${width}x${viewport_height}" --json \
  "prefer prefers-color-scheme $scheme" "clock data" "clock settle" "layout page") &&
height=$(printf '%s\n' "$layout" | jq -er 'select(.node.props.testId == "page") | .node.space.local.h | ceil') &&
bun exact.mjs agent web --size "${width}x${height}" \
  "prefer prefers-color-scheme $scheme" "clock data" "clock settle" "screenshot .exact/qa/home-${width}-${scheme}-full.png"
```

If the hero sizes itself to the viewport and stretches in a tall capture, use a Chromium full-page screenshot of the served build instead (Playwright `fullPage: true`), or stitch scrolled captures.

## Numeric gates

| Gate | Threshold | Measure | Fail |
| --- | --- | --- | --- |
| Starter remnants | 0 | Starter grep below. Compare string keys and copy against the scaffold commit. Count headers on every screen. | **P0** |
| Banned disclaimers | 0 hits | Disclaimer grep below, covering the catalog and literal `text` in `app.contract`. Hits are allowed only in `/docs` or `/changelog` technical notes. | **P0** |
| Landing sections | ≥ 8 substantive | Count `<section` in the served HTML, then subtract the nav, the footer, repeated strips, and filler cards. | P1 |
| Landing height | ≥ 3200px at 1440 | The `layout page` height. | P1 |
| Bespoke SVGs | ≥ 6 on `/` | Inline `svg` illustrations, diagrams, and charts. Icons and glyphs count as 0. | P1 |
| Depth sections | ≥ 3 | Sections with non-flat lighting or depth backgrounds. At least 6 gradient uses and 3 `box-shadow` uses on `/`. | P1 |
| Adjacent layouts | 0 repeats | No two neighboring sections share a layout. | P1 |
| Workspace regions | ≥ 3 at 1440 | Sidebar, main collection, and inspector are all visible. 4 KPI tiles with sparklines. | P1 |
| Seeded records | 5–8 | Count on first sign-in or launch with a fresh account. | P1 |
| Metric coherence | Exact | KPI totals equal the row sums. Cost equals rate × hours. | P1 |
| Palette | Distinct | Not the Round-1 beige plus forest or lime, not Bricolage Grotesque + DM Sans, at least 14 tokens, and at least 40° of hue separation from every other app in the repo. | P1 |
| Blind design score | ≥ 8/10 on every axis | See below. | P1 |

```sh
# Starter remnants: must print nothing
grep -n -E "component (Apps|PublicAppView|AppDetailView|Composer|BuildBadge|ProvidersView)\b|class=LanguagePanel" app.contract
# Banned disclaimers: review every hit; only /docs or /changelog notes may remain
B='\b(simulat(e|ed|ion)|sample|preview workspace|preview pricing|not yet billed|no charges|mock|demo)\b'
jq -r '.. | strings' strings/en.json | grep -n -i -E "$B"
grep -n -i -E "(text|button|h[1-6]|label|title)[^\"]*\"[^\"]*$B" app.contract
# Set origin to the served build. Subtract nav, footer, strips, and icons from the counts.
origin=https://your-app.example
mkdir -p .exact/qa &&
curl -fsSL "${origin%/}/" > .exact/qa/home.html &&
grep -o '<section' .exact/qa/home.html | wc -l &&
grep -o '<svg' .exact/qa/home.html | wc -l
```

## Blind benchmark score

Have a reviewer **who has not read the brief or the code**, such as a fresh subagent, score the captures only. Score from 1 to 10 against a named benchmark: **Linear** for workspaces, **Stripe** or **Vercel** for landing pages and developer products, **Apple** for consumer and native work. The axes are hierarchy, density, depth and atmosphere, typography, motion (from a recording), copy specificity, and brand distinctiveness. **Any axis below 8 means another iteration.** Record the scores and the single biggest gap per axis in `.exact/studio-qa.md`.

### Distinctiveness Pass

1. Locate each signature moment from the brief in the captures.
2. Name **5 visible elements that exist in no other app in this repo.** Fewer than 5 is a P1.
3. If the result could pass for the starter, or for another app in the repo with the logo swapped, that is a P1.

### Three inspection passes

- **Composition:** where attention lands first, alignment, line length, section rhythm down the whole page, and whether the primary action reads as primary.
- **Stress:** long strings, large text, 8 records, safe areas, short windows, and the keyboard and modals opening and closing.
- **Interaction:** focus, activation, pending, completion, and back. The visual feedback matches the real state transition. A retry after failure finishes without duplicating work.

### Games

Grade games against [Game Studio v3](../disposabl-game-studio/SKILL.md#v3-non-negotiables-iphone-duo-playtest), and score the blind benchmark against a flagship Apple Arcade or console title. A game that looks like a web page with a game embedded in it fails, however polished its parts.

| Gate | Threshold | Measure | Fail |
| --- | --- | --- | --- |
| Full-bleed world | ≥ 90% of the viewport area, no bars | `layout world` w × h ÷ viewport w × h on a standard phone, landscape and portrait, and the unfolded Duo. Inspect the pixels: no pillarbox or letterbox bands, no rounded frame or card border, no `meet` gutters. | **P0** |
| Control trays | 0 px of opaque reserved band | Gameplay captures with default settings on every touch host. Any permanent bottom button tray, black control strip, or opaque pad cluster eating screen area, or an opaque top HUD bar, fails. | **P0** |
| Play above the fold | Play fully visible, scroll offset 0 | Cold-launch title at 667×375, 844×390, 390×844, the folded cover screen, and unfolded. `layout play` bottom ≤ viewport height with no scroll. | **P0** |
| First-run tooltips | 3 of 3, each dismissed by its gesture | A fresh install shows the run, jump, and dash (once unlocked) tips over the live world, each dismissed by the accepted gesture and none blocking input. A relaunch shows none. | P1 |
| Stomp forgiveness | 10 of 10 | A hostless test plus a device trace: stomps landing at `enemyMidY + 6` while descending or at `vy >= -1.5` tiles/s score and bounce; side contacts hurt. | P1, **P0** if a clean stomp deals damage |
| HUD footprint | Pills only, inside safe-area corners | No HUD element outside the top safe-area corners except toasts. Text contrast ≥ 4.5:1 over the busiest frame. | P1 |

```bash
# Full-bleed and Play-above-fold gates (web, coarse touch layout). Repeat per size.
(
  set -eo pipefail
  size=844x390
  touch="prefer pointer coarse"
  bun exact.mjs agent web --size "$size" --json "$touch" "clock data" "clock settle" "layout play" \
    | jq -e 'select(.node.testId == "play") | .viewport as $v | .node as $n |
      $n.space.viewport as $b |
      ($n.visible.inViewport and ($n.visible.hidden | not) and ($n.visible.clipped | not)) and
      ($b.x >= 0 and $b.y >= 0 and $b.x + $b.w <= $v.w and $b.y + $b.h <= $v.h) and
      all($n.scroll[]; .sx == 0 and .sy == 0)'
  bun exact.mjs agent web --size "$size" --json "$touch" "clock data" "tap play" "clock settle" "layout world" \
    | jq -e 'select(.node.testId == "world") | .viewport as $v | .node.space.viewport |
      (.w * .h) / ($v.w * $v.h) >= 0.9'
)
```

`space.viewport` reports the box in viewport coordinates. For book-fold emulation, set `touch="prefer pointer coarse posture folded segments 2x1"`. Measure native hosts from captures with the same ratios.

These are also P1 gates: at least five visible depth planes, zero rectangle-only sprites, audible cues **heard on the physical device** (not only dispatched), every scrolling stage at least 180 tiles wide, and smooth frame pacing in the busiest encounter. Tier B 3D games also need a passing `game/prove.mjs` simulation and look result, with the native lane reported separately.

**Playtest by playing, on a phone:** cold-launch to Play without scrolling, follow the three tips, run and jump with the invisible zones (stick ring appears and vanishes), stomp late from a descent, reach the stage 1 checkpoint, die, retry, clear the stage, pause and resume, toggle Visible Gamepad Pads, then relaunch and confirm the best score and that the tips stay dismissed. On iPhone Duo, play unfolded full-bleed across the whole display (nothing on the hinge), then laptop fold with the world on top and the touch surface below.

## Exact verification commands

Run these from the Exact app directory, usually `apps/apps`. Check runner requirements with `bun exact.mjs --help` and in the SDK's `docs/start-here.md`.

- **Boat R2 and Chromium.** In a fresh shell, source `"$HOME/.local/share/exact-r2-kit/env.sh"` and put `$HOME/.local/bin` on `PATH`. Browser-backed checks need a runnable Chromium carrier and its system libraries. If the pinned Playwright carrier is unavailable, set `CHROME` to a working Chromium executable, and check that the browser launched before you claim visual evidence.
- **Server precondition.** Web `verify`, `test`, and `agent` build and serve their own copy. Start the external services the flow needs (a Convex preview or local backend) and confirm the origin is reachable. A startup failure means the runtime check is blocked.
- **Android runner.** Use an authorized runner with the intended `ANDROID_SERIAL`. `verify android` builds its own APK. `test android` and `agent android` drive an APK built and installed with `bun exact.mjs android`. In Boat, run web and local checks, and leave native builds to GitHub Actions.

| Enabled client | Baseline command |
| --- | --- |
| Web | `bun exact.mjs verify web`, then the full-page drives above |
| iOS | `bun exact.mjs verify ios` on an iOS 27 Simulator, plus iPhone Duo book and laptop posture checks |
| Android | `bun exact.mjs verify android` on latest Android (Material 3 Expressive). Read its coverage limits and capture the real app separately. |
| Windows | `bun exact.mjs verify windows` on a supported runner |
| macOS | `bun exact.mjs test macos`, then `bun exact.mjs agent macos --chrome platform "clock data" "screenshot .exact/qa/mac.png window"` |
| Linux | `bun exact.mjs linux`, then `bun exact.mjs test linux`. Headless: `bun exact.mjs agent linux "screenshot .exact/qa/linux.png"` |

`verify` runs Contract tests and host-supported first-screen, test-end, and relaunch checks. Read the whole report: a passing exit code can still come with counted findings. Drive any uncovered state yourself. Use stable `testId`s. Set the scheme with `prefer prefers-color-scheme dark|light`, run `check both` for both schemes, and run `prefer prefers-reduced-motion reduce` to verify reduced motion against [Taste and Brand](../disposabl-taste-brand/SKILL.md#depth-motion-and-host-conventions). Pointer chords, platform dialogs, screen readers, haptics, audio, and window behavior may need a live host. Coordinate device ownership with other runs.

## P0: blocks release

- A crash, dead primary button, redirect loop, trapped modal, unrecoverable error, failed retry or save, or data loss on an advertised resume path.
- A core flow unusable at a supported viewport.
- Account leakage, another user's data, or a broken mandatory account-deletion path. Disallowed mobile billing or sideload steering.
- Starter UI remnants, a doubled header, or any banned disclaimer string in UI chrome.
- A game that cannot start, be controlled, progress, pause, end, or retry. Stuck held input, missed short taps, unplayable collision, or a failed movement-plus-action chord on a touch host.
- A mobile game whose world is half-screen, card-wrapped, framed, pillarboxed, or letterboxed (under 90% of the viewport area on a standard or unfolded screen), that reserves a permanent opaque button tray or HUD bar by default, or whose title needs scrolling to reach Play.
- A public route that cannot be fetched directly, serves the wrong document or status, or exposes private data.

## P1: fix before handoff

- Any failed numeric gate, a blind-score axis below 8, or a failed Distinctiveness Pass.
- Misleading empty or loading states, unannounced results, or dead or surprising secondary controls.
- Missing game feedback, or an unreliable best score.
- Missing or blocking first-run gesture tooltips, an unforgiving or untested stomp or core-mechanic hit window, a HUD outside the safe-area corner pills, or game audio never heard on a physical device.
- A wrong or missing public title, description, canonical, Open Graph, or Twitter tag. Duplicate tags, broken share images, mismatched JSON-LD, or empty public HTML.
- An iOS icon with an alpha channel. [Opaque App Icon Rule](../disposabl-taste-brand/SKILL.md#opaque-app-icon-rule)

## Target-specific proof

- **Web discovery:** fetch served HTML for the public routes. Inspect the `<head>`, metadata, landmarks, canonical and asset URLs, and JSON-LD. Check that `/sitemap.xml`, `/robots.txt`, `/llms.txt`, and the 1200×630 OG image resolve.
- **Store flows:** with a disposable account, drive sign-in, re-entry, and in-app account deletion. For payments, use authorized test environments for entitlement, cancellation, and restore.
- **Games:** record title → play → tips → progress → pause and resume → game over or clear → retry. Show a two-contact chord on each touch host, including the running Android APK: hold the left-zone stick while tapping and flicking in the right zone, then reverse the release order, slide a thumb across the midline, and interrupt the app.

| Claim | Evidence |
| --- | --- |
| Full landing page | Full-page captures at 1440 and 390 in both schemes, plus the section, height, and SVG counts |
| Populated workspace | Captures at 1440×900 and 390, the seeded record count, and the reconciled KPI math |
| Real verb works | Captures of each intermediate state, plus the final state after a reload |
| Two-thumb controls | A recording or touch trace with left-zone stick movement continuing through a right-zone press, flick, and lift |
| Full-bleed game | The `world` and `play` layout measurements at each size, plus captures showing no bars, frame, or tray |
| Teach-by-playing | A fresh-install recording of all three tips dismissing on their gestures, and a relaunch with none |
| Error recovery | Failure with input intact, a successful retry, and the saved state after reopening |

## Completion evidence

- Keep final captures for every exercised target, plus recordings when a claim depends on motion, timing, or simultaneous input. Note the route or action behind each capture.
- Report local checks, native runtime, hosted CI, and publication as separate lanes. Mark a blocked lane unverified, with the real error.
- A build, a test badge, or a screenshot alone does not prove a working flow. A reproducible P0 or P1 needs a fix and a clean rerun.
- Reopen the final captures after the last change, and confirm they match the commit going into delivery. Deliver through [disposabl-build-app](../disposabl-build-app/SKILL.md).

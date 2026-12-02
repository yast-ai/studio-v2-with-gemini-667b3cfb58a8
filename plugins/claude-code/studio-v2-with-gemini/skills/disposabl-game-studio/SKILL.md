---
name: disposabl-game-studio
description: "Game Studio v3: build console-quality games in Disposabl Exact with a 100% full-bleed edge-to-edge world, whisper-light safe-area HUD pills, invisible split-zone gesture controls with a floating thumbstick, interactive self-dismissing first-run tooltips, iPhone Duo fold layouts, generated WAV audio and 3-track sequencer music, multi-stage levels, forgiving tuned physics, and a rendering tier router that sends true 3D, open-world, racing, and action games to Exact's GPU game engine."
---

# Disposabl Game Studio (v3)

Read `disposabl.json` and the Studio brief. Before coding, inventory the mechanics, controls, goals, failure, and progression. Give each core mechanic an authored encounter and an acceptance check. **Pick the rendering tier first** ([router](#rendering-tier-router)), and write it into the brief.

**Craft budget (R7).** Build one playable, art-complete encounter first, then the full progression. Core gameplay (physics, controls, the first stage's art and audio) takes **at least 55%** of the budget and must reach 8/10 or higher in a real playtest on a phone before you build menus, the store page, or extras. Title and menu chrome use the game row of the [font matrix](../disposabl-taste-brand/SKILL.md#r4--palette-and-font-matrix) and a palette drawn from the world art. No starter UI survives. [R0](../disposabl-studio/SKILL.md#r0--the-scaffold-is-plumbing-never-design)

For a reference title, deliver reference-class feel and structure through an original hero, enemies, power-ups, block designs, world names, music, and levels. Use original symbols, silhouettes, and environment shapes throughout. Keep trademarked names, likenesses, signature block glyphs, iconic pipe shapes, and recognizable power-up designs out of the game. In the handoff, describe the original world, characters, and art positively.

## v3 non-negotiables (iPhone Duo playtest)

The v2 build failed the founder playtest because it framed the game like a web widget: a pillarboxed world inside a rounded card, an opaque score bar across the top, and a tray of four large pads filling the bottom third. A console or Apple Arcade game gives the screen to the world. Every game ships these, on every touch host (`ios`, `android`, iPhone Duo, coarse-pointer web):

| Rule | Ship | Banned |
| --- | --- | --- |
| **Full-bleed world** | The world fills **100% of the physical viewport, edge to edge** (`position="absolute" inset=0`), through a dynamic-aspect camera or `preserveAspectRatio="xMidYMid slice"`. It paints under the notch, the Dynamic Island, and the home indicator. | Pillarboxing or letterbox bars, a rounded frame or card border around the game, `meet` scaling that leaves bands, a world under 90% of the viewport area. |
| **Floating HUD** | Translucent pills tucked into the safe-area top corners (`env(safe-area-inset-top)`). | An opaque HUD bar or any full-width band that takes vertical space from the world. |
| **Invisible controls** | Full-screen invisible split touch zones over the world, with a floating thumbstick ring that appears only under the finger. | A permanent bottom button tray, a black control strip, or opaque pads covering 25–30% of the screen by default. |
| **Live title** | The title runs full-bleed over the animated world, with **Play visible without scrolling** on the folded cover screen and the unfolded display. | A scrolling title page, a title card on a flat background, or Play below the fold. |
| **Teach by playing** | Self-dismissing gesture tooltips over the live world on first play. | A static text wall, a modal "How to play" page, or no onboarding. |

## Rendering tier router

Route by the genre in the brief. Never fake 3D with layered 2D when the brief asks for a 3D camera.

| Tier | Genres | Engine and art |
| --- | --- | --- |
| **A: Stylized full-bleed 2D** | Platformer, arcade, puzzle, shmup, top-down action, endless runner | Contract + full-bleed `svg` world in `app.contract`/`app.ts`, one `every(frame, step)` simulation owner. At least 5 parallax planes, weather and lighting particles, and multi-pose outlined sprites. Optional `@exact/shader` backdrop for sky, water, fog, or god rays (below). |
| **B: True 3D, open world, racing, action, shooter** | GTA-class city sandbox, 3D racer, 3D action or brawler, third- or first-person shooter, flight, 3D exploration | Exact's GPU game engine: `game/` with `exact-game` and `exact-game-render` linked into the app's **GPU module** (`gpu-module` / `gpu-shader` recipes). Rust gameplay in `logic/src/lib.rs`, menus and HUD in `app.contract`. A real 3D camera, PBR (metallic-roughness) materials, sun shadows, fog, LOD, a floating virtual stick, camera look-drag, and the same interactive tooltips. |

**Tier A shader backdrop.** Run `bun exact.mjs add @exact/shader`, then put `canvas surface=shader(src="assets/sky.wgsl", maxFps=30) position="absolute" inset=0 aria-hidden=true` behind the transparent SVG world. A shader canvas is opaque, so it is the bottom layer. Reduce Motion holds it still. Report its errors through `exactSurface("shader")`. Use the Rust GPU surface (Exact's `docs/recipes/gpu-module.md`) only for texture channels or multiple passes.

**Tier B engine path.** Brief it explicitly, including the native-build lane:

- **Start.** From the Exact checkout, run `bun game/new.mjs ./my-game` and `bun game/dev.mjs ./my-game`. From another directory, run `bun /path/to/exact/scripts/exact.mjs new ./my-game --game`, then run `bun exact.mjs web` inside the game. Gameplay lives in `logic/src/lib.rs`. Menus, HUD pills, tooltips, and Pause live in `app.contract`, layered over the full-bleed world `canvas`. The engine module loads after the app's first pixel, so the title appears instantly. A game whose other screens draw gets its own module through `gpu.modules` in `app.json`.
- **Controls.** Declare them once in `Game::actions`: `Stick::wasd().or_arrows().or_pad(Pad::Left).or_touch(Region::Left)` with `.dead_zone(0.15)` and `.curve(Curve::Power(1.5))` for the floating move stick; `.button_touch("jump", Region::Right)`; `.tap("dash", …)`, `.double("roll", …, 0.25)`, `.hold("sprint", …, 0.2)`, and `.context("driving", …)` for vehicles. Turn the camera from right-region drag deltas (`input.pointer()`) and put `MouseLook { yaw_per_point, pitch_per_point, pitch_limit }` on the camera so turns show between ticks. For mouse look on desktop, add `"pointer-lock"` to `app.json`'s `data` array and mark the canvas `data-pointer-lock="true"`. Prove the touch look-drag on a phone.
- **Look.** Bake glTF models and textures from `art/` with `exact-game-bake` (metallic-roughness PBR, BC/ASTC payloads). Light with a shadowed `DirectionalLight` sun and a `Shadows` resource, `LightShadows` on street lamps and headlights, a second unshadowed `DirectionalLight` as moon fill, and `Environment`/`Fog` for haze. Use `ModelLod` for city blocks, traffic, and crowds, `Opacity` to fade occluders between camera and player, and `const PREPARE` to prewarm the first spawns. Frame the launch camera to the canvas in `Game::first_frame`. The renderer follows `exactViewport().gpuTier` (`Game::quality`), and phones are never `high`, so budget for `low` and `mid`.
- **Proof and CI.** From the game directory, use `bun exact.mjs check` for determinism, `bun exact.mjs prove` for the first baseline, and `bun exact.mjs prove --repin --release` before shipping. `bun proof.mjs web --screenshot-only` is `UNVERIFIED`, never proof. Open one `LOOK` picture before reporting. Native iOS, Android (Exact's `docs/recipes/gpu-module-android.md`), and Windows builds run in **GitHub Actions**, never in Boat. After the first baseline, use `bun exact.mjs prove --hosts linux,ios --device --phone <device-id>` for a paired phone. Name this lane in the brief and report it separately.

## Scrolling platformer release gates (Tier A)

- **Parity pack.** Include hit-from-below collectible blocks, blocks that break when powered up, a growth pickup that shrinks the player on hit instead of killing them, a ranged pickup, and a timed invincibility pickup. Ship stompable walkers, a kickable shelled enemy, a flying or jumping enemy, pits, moving platforms, and a goal with a height bonus. Add a stage timer, lives, an extra life every 100 collectibles, and at least one hidden bonus area per stage.
- **Level scale.** Author ASCII tilemap rows in a typed data file with the legend at the top. Ship at least four themed stages, covering three distinct worlds and a finale or boss, plus a stage select or world map. Each stage spans at least 180 tiles (about ten screens or more). Each stage runs teach → test → twist → payoff and has a midpoint checkpoint, a distinct enemy mix, and a secret. Stage 1's opening geometry teaches movement and jumping safely, paired with the [first-run tooltips](#interactive-first-run-tooltips-required). Play starts within two taps of cold launch.
- **Camera.** The visible world width follows the viewport aspect (`worldW = 180 × width / height` units at a 180-unit world height), so a phone, an unfolded Duo, and a laptop show more level instead of bars. Clamp the vertical framing so the ground, the player, and the next jump stay in view on the tallest portrait aspect. Cull tile columns and visible entities to the camera bounds plus two columns on each side. Keep the camera inside the level bounds with a dead zone or look-ahead. Keep camera effects out of collision and input coordinates.

### Physics starting values for a 16-unit tile

The world is y-down: positive `vy` falls.

| Parameter | Baseline |
| --- | --- |
| Walk / run | 5.5 / 9 tiles/s. Ground acceleration reaches target speed in 0.35 s. Skid deceleration ×2. Air control 65%. Analog stick input scales the target speed. |
| Jump | Apex of 4.5 tiles held, 1.5 tapped. Release cuts upward `vy` to `vy * 0.45`. A running jump adds 0.75 tile. |
| Gravity | ×1 while rising, ×1.8 while falling or after release, terminal speed 18 tiles/s. Apex gravity ×0.5 while `abs(vy) < 1.5` tiles/s and Jump is held. |
| Forgiveness | 90 ms coyote time, 120 ms jump buffer, corner correction up to 4 world units. |
| **Generous stomp** | A contact is a stomp when `playerBottom <= enemyMidY + 6` world units **and** the player is descending (`vy > 0`) or barely rising (`vy >= -1.5` tiles/s). Only a side or underside contact hurts. Resolve the stomp before damage in the same step. |
| Contact | Stomp bounce at 60% of jump launch speed (a held Jump bounces to full height), with 40 ms hit-stop and a squash pose. Damage grants 1.2 s of invulnerability. |

Tune by playing on the target phone. Try short and long presses, reversal, ledge timing, corner overlap, late stomps from the side, and simultaneous hits. Resolve contacts in logical world units, and score each pickup or stomp once. Add a hostless test for each forgiveness rule: a stomp at `enemyMidY + 6` while falling at 0.5 tiles/s scores, and one at `enemyMidY + 7` hurts.

## Simulation and art

- Use one simulation owner in the standard `app.contract` and `app.ts` path. Gate `every(frame, step)` to active foreground play, and suspend it on pause or focus loss. Sample `performanceNow()` in milliseconds, accumulate elapsed time, and consume fixed `1000 / 60` ms physics steps with bounded catch-up. On resume, reset the frame stamp and the backlog. Update the HUD only when a displayed value changes.
- Render culled SVG art at 60 fps in the busiest encounter. Bound particles and score popups. Keep view keys stable. Measure frame pacing on the target.
- Use at least five parallax depth planes: sky gradient and sun or moon (0.0), far silhouettes (0.15), rim-lit hills or architecture (0.4), near flora or lamps (0.75), the gameplay plane (1.0), and sparse foreground tufts that never occlude play (1.25). Desaturate and lighten distant planes. The gameplay plane gets the strongest saturation and the most readable silhouettes. Use SVG `defs` gradients for sky and rim light. Add bounded weather and light particles per world (drifting embers, rain streaks, dust motes, fireflies) and a lighting shift at the stage's twist.
- Draw original sprites in two or three tones with a 1.5-unit dark outline and an eye readable at 24px. Key at least four run frames plus idle, jump, fall, skid, hurt, and celebrate. Squash to 1.15×0.85 on landing and stretch to 0.9×1.1 at takeoff. Texture tiles with a top highlight, a bottom shade, and a motif. Use paths and shapes that read at play scale.
- Keep world, HUD, and gesture colors in `app.forma` as `scheme=fixed` tokens, so no color lives as a literal in Contract. Replace each `⟨…⟩` with a value from your world palette. HUD pills and tooltips are translucent (about 30–45% alpha) and must keep 4.5:1 text contrast over the busiest world frame:

```forma
forma brand

theme
  art.hills = ⟨hills⟩ scheme=fixed
  hud.pill = ⟨translucent-pill⟩ scheme=fixed
  ink.hud = ⟨hud-text⟩ scheme=fixed
  zone.ring = ⟨stick-ring⟩ scheme=fixed
  tip.fill = ⟨translucent-tip⟩ scheme=fixed
  ink.tip = ⟨tip-text⟩ scheme=fixed
```

- Apply the motion and art criteria in [Taste and Brand](../disposabl-taste-brand/SKILL.md#visual-rejection-rules). Ship the iOS icon as a 1024×1024 opaque RGB PNG. [Opaque App Icon Rule](../disposabl-taste-brand/SKILL.md#opaque-app-icon-rule)

## Full-bleed stage, HUD, and title

- **Stage.** The root is a stable `main` at `width="100%" height="100%" position="relative" overflow="hidden"`. The world is its first child at `position="absolute" inset=0`, with no border, radius, padding, or background band. Landscape and portrait both stay full-bleed: portrait shows a taller slice through the vertical framing rule, never bars.
- **HUD.** At most two pill clusters: score, collectibles, lives, and timer top left; Pause top right. Inset them with `calc(env(safe-area-inset-top) + 8px)` and the matching left and right insets. Use `pointer-events="none"` on everything but Pause, so the HUD never eats a touch. Show the stage name as a 2-second toast, not a permanent header. On a book fold, keep both clusters on the outer corners, clear of the hinge.
- **Title and attract.** The world runs full-bleed behind the title with an auto-scrolling demo camera, weather, and music on first tap. Lay the title lockup, **Play**, and the stage select in one non-scrolling `column position="absolute" inset=0 justify-content="center"` inside the safe area, and size the lockup with `min()`/`clamp()` so Play fits at the smallest supported viewport (667×375 landscape and the folded cover screen) and on the unfolded display. Play is the largest, highest-contrast control. On a laptop fold, the title sits on the top segment and Play plus the stage select sit on the bottom segment, under the thumbs. Give Play `testId="play"` and the world box `testId="world"`: Visual QA measures both.

## Gesture controls and keyboard

On touch hosts, the world is the controller. Lay **two invisible zones** over the full-bleed world: the left half moves, the right half acts. They draw nothing at rest.

- **Left zone: floating thumbstick.** The first `pointerdown` anywhere in the left half sets the stick anchor. A translucent ring and knob appear at the anchor only while that finger is down, and vanish on lift. Horizontal travel of 44 CSS px is full deflection, with a radial dead zone of about 8 px applied in the simulation. Running is analog. Re-anchor when the finger drifts more than 64 px past the ring edge, so a sliding thumb never loses control.
- **Right zone: action.** A tap or hold anywhere in the right half is Jump: the press is the jump edge, and the lift cuts the jump for variable height. A quick flick (≥ 48 px horizontal within 220 ms) or a double tap within 250 ms is dash, sprint, or ranged attack, once unlocked. Holding the right zone while the stick runs is the run-and-jump chord, and it must never drop either contact.
- **Contacts.** Track each contact by **(zone, pointerId)**: the same `(control, pointerId)` rule as v2, with the zone as the control. Use `pointerdown`, `pointermove`, and `pointerup` only. Exact delivers `pointerup` for both lift and cancellation, including a lift outside the zone, so **omit `pointercancel`**. Set `touch-action="none"` on both zones before any touch starts.
- **Visible Gamepad Pads (accessibility).** Pause offers a **Visible Gamepad Pads** toggle, off by default and persisted. When it is on, draw translucent stick and Jump glyphs at fixed thumb positions inside the same zones, with `pointer-events="none"`, so input still flows through the one zone path. Even then, never add an opaque tray or a reserved band.

The layout below keeps a stable root, renders the full-bleed world first, then the zones, the floating ring, the tooltips, and the HUD on top. Connect `moveX`, the held zones, and the jump and dash timestamps to the simulation's input owner.

```contract
shape GameViewport
  width: number
  height: number
  pointer: string
  prefersReducedMotion: bool
  horizontalViewportSegments: number
  verticalViewportSegments: number

shape Contact
  zone: string
  id: number

style Zone
  position="absolute" bottom=0 width="50%" touch-action="none"

style Pill
  display="flex" align-items="center" gap=6 padding="4px 10px" border-radius=999 background-color="hud.pill" color="ink.hud"

style Tip
  padding="8px 14px" border-radius=999 background-color="tip.fill" color="ink.tip" pointer-events="none"

component GameStage
  resource viewport = exactViewport() as shape GameViewport
  state contacts: Contact[] = []
  state moveId = -1
  state anchorX = 0
  state anchorY = 0
  state moveX = 0
  state jumpRequestedAt = -1
  state actDownX = 0
  state actDownAt = -1
  state dashRequestedAt = -1
  state dashUnlocked = false
  state tip = 0
  state showPads = false
  state lives = 3
  derive touch = viewport.pointer == "coarse"
  derive laptop = viewport.verticalViewportSegments == 2
  derive held = contacts.map(c => c.zone)
  derive worldW = viewport.height > 0 ? 180 * viewport.width / viewport.height : 320
  derive zoneTop = laptop ? "env(viewport-segment-top 0 1)" : "0px"
  action down(zone: string, e: PointerEvent)
    if e.button == 0 and contacts.filter(c => c.zone == zone and c.id == e.pointerId).length == 0
      contacts = contacts.concat([Contact(zone=zone, id=e.pointerId)])
      if zone == "move" and moveId == -1
        moveId = e.pointerId
        anchorX = e.offsetX
        anchorY = e.offsetY
      if zone == "act"
        let now = performanceNow()
        jumpRequestedAt = now
        actDownX = e.offsetX
        actDownAt = now
        if tip == 1
          tip = dashUnlocked ? 2 : 3
  action steer(zone: string, e: PointerEvent)
    if zone == "move" and e.pointerId == moveId
      let dx = e.offsetX - anchorX
      let nextMoveX = dx > 44 ? 1 : (dx < -44 ? -1 : dx / 44)
      moveX = nextMoveX
      if tip == 0 and (nextMoveX > 0.5 or nextMoveX < -0.5)
        tip = 1
  action lift(zone: string, e: PointerEvent)
    contacts = contacts.filter(c => c.zone != zone or c.id != e.pointerId)
    if zone == "move" and e.pointerId == moveId
      moveId = -1
      moveX = 0
    if zone == "act" and dashUnlocked and e.offsetX - actDownX > 48 and performanceNow() - actDownAt < 220
      dashRequestedAt = performanceNow()
      if tip == 2
        tip = 3
  view
    main width="100%" height="100%" position="relative" overflow="hidden"
      box position="absolute" top=0 left=0 right=0 height=(laptop ? "env(viewport-segment-height 0 0)" : "100%") color="art.hills" testId="world"
        svg viewBox=(`0 0 ${worldW} 180`) preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-label="Playfield"
          path d="M0 144 Q70 94 140 136 T320 128 V180 H0 Z" fill="currentcolor"
      if touch
        box class=Zone top=zoneTop left=0 role="button" aria-label="Move: drag left or right" testId="move-zone" pointerdown=down("move") pointermove=steer("move") pointerup=lift("move")
          if moveId != -1
            box position="absolute" left=(anchorX - 36) top=(anchorY - 36) width=72 height=72 border-radius=36 border-width=2 border-style="solid" border-color="zone.ring" opacity=0.55 pointer-events="none" aria-hidden=true
              box position="absolute" left=(24 + moveX * 22) top=24 width=24 height=24 border-radius=12 background-color="zone.ring" opacity=0.8
          if showPads and moveId == -1
            box position="absolute" left="calc(env(safe-area-inset-left) + 48px)" bottom="calc(env(safe-area-inset-bottom) + 40px)" width=72 height=72 border-radius=36 border-width=2 border-style="solid" border-color="zone.ring" opacity=0.35 pointer-events="none" aria-hidden=true
        box class=Zone top=zoneTop right=0 role="button" aria-label="Jump: tap or hold. Flick to dash" testId="act-zone" pointerdown=down("act") pointermove=steer("act") pointerup=lift("act")
          if showPads
            box position="absolute" right="calc(env(safe-area-inset-right) + 48px)" bottom="calc(env(safe-area-inset-bottom) + 40px)" width=88 height=88 border-radius=44 background-color="zone.ring" opacity=(held.includes("act") ? 0.6 : 0.3) pointer-events="none" aria-hidden=true
        if tip < 3
          column position="absolute" top=zoneTop bottom=0 left=0 width="50%" align-items="center" justify-content="center" pointer-events="none" opacity=(tip == 0 ? 1 : 0) transition="opacity 0.24s ease-out"
            text "Drag left to run" class=Tip role="status"
          column position="absolute" top=zoneTop bottom=0 right=0 width="50%" align-items="center" justify-content="center" pointer-events="none" opacity=(tip == 1 ? 1 : 0) transition="opacity 0.24s ease-out"
            text "Tap or hold right to jump" class=Tip role="status"
          column position="absolute" top=zoneTop bottom=0 right=0 width="50%" align-items="center" justify-content="flex-end" padding-bottom="20%" pointer-events="none" opacity=(tip == 2 ? 1 : 0) transition="opacity 0.24s ease-out"
            text "Swipe right to dash" class=Tip role="status"
      row position="absolute" top="calc(env(safe-area-inset-top) + 8px)" left="calc(env(safe-area-inset-left) + 12px)" gap=6 pointer-events="none"
        box class=Pill testId="hud-lives"
          text `♥ ${lives}`
      button "Pause" class=Pill position="absolute" top="calc(env(safe-area-inset-top) + 8px)" right="calc(env(safe-area-inset-right) + 12px)" aria-label="Pause" testId="pause"
```

- iOS can assign the same pointer ID on different nodes, so pass the zone to every binding. Use `pointermove` for steering and flicks. Use only Exact's supported bindings, and **omit `pointercancel`**.
- **Android unified touch overlay.** Ordinary sibling Contract views lose the first contact when a second finger lands, so on Android replace the two zones with **one** full-screen `box position="absolute" inset=0 touch-action="none"` that binds `pointerdown`, `pointermove`, and `pointerup`. At `pointerdown`, bucket the contact by `e.clientX < viewport.width / 2` into `move` or `act`, store that zone in its `Contact`, and route the pointer's later moves and lift by the stored zone, so a thumb that slides across the midline keeps its role. Use `clientX`/`clientY` for the stick anchor there. Keep this overlay only if the real APK proves it keeps both contacts; otherwise use the Tier B engine's `Region` touch input. Check the running APK: hold the stick while tapping Jump repeatedly, flick while running, release in both orders, slide across the midline, and interrupt the app. Run the same chord on iOS and mobile web.
- **Keyboard and fine pointers.** On fine-pointer hosts, hide the zones and show key-glyph tips instead ("← → to run", "Space to jump", "Shift to dash"). Bind `key=keyDown` and `keyup=keyUp` to `(k: string, e: KeyboardEvent)` on a focusable gameplay surface. Test the arrows, Space, a run/action key, Pause, and Retry. Use `e.code` for physical mappings, ignore repeats for one-shot actions, and prevent defaults only for handled game keys while the surface is focused. Merge touch and keyboard holds independently. Clear both, reset `moveId`, and reset buffered edges on scene change, pause, focus loss, backgrounding, and round end. Offer keyboard and accessible activation paths.

### Interactive first-run tooltips (required)

- The moment Stage 1 goes live in full-bleed, show the tips **over the running world**, one at a time, never blocking input: (1) a ghost ring drifting left and right in the left zone with **"Drag left to run"**, dismissed the instant `moveX` passes 0.5; (2) a ripple pulsing in the right zone with **"Tap or hold right to jump"**, dismissed on the first accepted jump; (3) **"Swipe right to dash"** (or fire), shown only when that move unlocks, dismissed on the first flick. Each fades out over 240 ms.
- Advance a tip from the gesture that the simulation actually accepts, not from a timer. A tip that waits 6 s re-pulses once. Pause and resume keep the step.
- Persist completion beside the best score, so a returning player sees no tips. Offer **Replay tutorial** in Pause. Under Reduce Motion, hold the ghost ring and ripple still and fade only. Give each tip `role="status"`, so screen readers announce it.
- Stage 1's opening geometry pairs with the tips: flat run-up, then a low step, then the first stompable walker after the jump tip clears.

### iPhone Duo and flagship phones (required whenever `ios` is enabled)

Follow Exact's `recipes/foldables.md` (`devicePosture`, `horizontalViewportSegments`, `verticalViewportSegments`, `env(viewport-segment-* <x> <y>)`). Test on iPhone 17/18-class phones, iPhone Duo, and Pixel flagships.

- **Unfolded book** (`horizontalViewportSegments == 2`): the world spans the **entire display edge to edge** as a panoramic camera (more level visible, never two letterboxed halves). The gesture zones are the outer halves, so the hinge is the zone boundary, and no ring, tip, pill, or button ever sits on the hinge: clamp the stick anchor at least 36 px from `env(viewport-segment-left 1 0)`. HUD pills stay in the outer top corners.
- **Laptop fold** (`verticalViewportSegments == 2`): the full-bleed world fills the top segment (`0 0`) with nothing over it but the HUD pills. The bottom segment (`0 1`) is a sleek translucent touch surface: the same invisible move and act zones, faint zone glyphs, a tactical minimap or stage progress, and status, with Pause and Map centered. End it at `bottom: 0`. No control crosses the hinge.
- **Folded cover screen:** standard full-bleed phone layout. Play is visible without scrolling.
- Keep the simulation, the zone instances, and the tip step stable across posture changes, and release every contact when the posture changes mid-hold.

## Required sound and music

Ship jump, land, coin, stomp, bump, hurt, powerup, clear, and gameover effects, plus a looping three-track chiptune on audio hosts. A player mute toggle is optional. Start from this `apps/apps/scripts/gen-sfx.ts`. Run `bun scripts/gen-sfx.ts` from `apps/apps`, commit the generator and the WAVs it writes to `apps/apps/assets/`, and keep the existing `scripts/locales.mjs` build hook. Extend that hook with an orchestrating script only if generation must run at build time.

```ts
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const rate = 22050;
const directory = join(import.meta.dir, "../assets");
await mkdir(directory, { recursive: true });
const cues: Record<string, [startHz: number, endHz: number, seconds: number]> = {
  jump: [260, 660, .15], land: [145, 58, .09], coin: [880, 1320, .13],
  stomp: [190, 75, .12], bump: [220, 130, .08], hurt: [410, 140, .22],
  powerup: [330, 990, .32], clear: [440, 880, .45], gameover: [330, 82, .55],
  "lead-root": [523.25, 523.25, .18], "lead-major": [659.25, 659.25, .18],
  "lead-minor": [622.25, 622.25, .18], bass: [130.81, 130.81, .22], tick: [2200, 260, .05],
};
for (const [name, [startHz, endHz, seconds]] of Object.entries(cues)) {
  const frames = Math.round(seconds * rate);
  const wav = Buffer.alloc(44 + frames * 2);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); // PCM
  wav.writeUInt16LE(1, 22); // Mono
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(frames * 2, 40);
  for (let frame = 0; frame < frames; frame++) {
    const time = frame / rate;
    const cycles = startHz * time + (endHz - startHz) * time ** 2 / (2 * seconds);
    const square = cycles % 1 < .5 ? 1 : -1;
    const envelope = Math.min(1, time / .005) * (1 - time / seconds) ** 2;
    wav.writeInt16LE(Math.round(11000 * square * envelope), 44 + frame * 2);
  }
  await Bun.write(join(directory, `${name}.wav`), wav);
}
```

Declare each shipped asset with a top-level `sound "assets/…"`. Call `playSound("assets/jump.wav", gain=0.55)` at the accepted jump edge, and give every other cue its own event edge. On web, start playback on a tap or key (the title's first tap qualifies), gate the sequence to active play, and key it by the stage's music variant. Keep the positional field order from the SDK's sequencer recipe.

```contract
sound "assets/jump.wav"
sound "assets/lead-root.wav"
sound "assets/lead-major.wav"
sound "assets/lead-minor.wav"
sound "assets/bass.wav"
sound "assets/tick.wav"

shape Step
  beat: number
  src: string
  gain: number
  group: string
  note: number
  velocity: number
  channel: number
  duration: number
  haptic: string

shape Track
  beats: number
  loops: number
  offset: number
  output: string
  steps: Step[]

fn cue(beat: number, src: string, gain: number): Step = Step(beat=beat, src=src, gain=gain, group="", note=-1, velocity=100, channel=0, duration=0.25, haptic="")
fn lane(steps: Step[]): Track = Track(beats=4, loops=0, offset=0, output="", steps=steps)

component StageAudio
  state playing = false
  state underground = false
  derive third = underground ? "assets/lead-minor.wav" : "assets/lead-major.wav"
  derive melody = lane([cue(0, "assets/lead-root.wav", 0.24), cue(0.5, third, 0.2), cue(1.5, third, 0.22), cue(3, "assets/lead-root.wav", 0.2)])
  derive bass = lane([cue(0, "assets/bass.wav", 0.24), cue(2, "assets/bass.wav", 0.24)])
  derive rhythm = lane([cue(0.5, "assets/tick.wav", 0.12), cue(1.5, "assets/tick.wav", 0.12), cue(2.5, "assets/tick.wav", 0.12), cue(3.5, "assets/tick.wav", 0.12)])
  sequence music when playing key=(underground ? "underground" : "overworld")
    play([melody, bass, rhythm], bpm=120)
  action start(minor: bool)
    underground = minor
    playing = true
  action jump
    playSound("assets/jump.wav", gain=0.55)
  view
    row
      button "Overworld" press=start(false) testId="overworld"
      button "Underground" press=start(true) testId="underground"
      button "Test jump cue" press=jump testId="jump-cue"
```

**Audible on the device.** Listen on the physical phone (and the Duo) at normal volume: the jump, stomp, and coin cues and all three music tracks must be heard, not just dispatched. Record the device, the build, and what was heard in the QA log. On Linux and Windows targets that record events without playing them, verify dispatch and visual feedback. Use supported haptics for impact or success (stomp, damage, clear), and verify any mute preference across a restart. Tier B games use `game.audio` in `app.json`.

## Complete and verify the loop

Show the live objective, score, timer, lives, and pause as floating pills. Pause freezes progression and offers Resume, Restart or Exit, **Visible Gamepad Pads**, and **Replay tutorial**. Stage clear shows the earned result and the next stage over the frozen world. Game over gives the cause, the best score, and one-tap retry over the world. Persist the best score, tutorial completion, and the pads preference, and reset per-run input, contacts, timers, entities, score, and collision flags.

**Playtest for real, on a phone:** cold-launch to Play without scrolling, follow the three tips, play stage 1 to completion with the stick and Jump chord, stomp late from a descent, lose and retry, play the other stages through, unfold and fold the Duo mid-run, then relaunch and verify the saved record, progression, and that the tips stay dismissed. [Visual QA](../disposabl-visual-qa/SKILL.md)

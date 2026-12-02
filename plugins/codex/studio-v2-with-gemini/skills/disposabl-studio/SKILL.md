---
name: disposabl-studio
description: "Use when asked to make, build, clone the functionality of, or redesign an app, website, SaaS dashboard, or 2D game in a Disposabl Exact project, including one-line prompts. Runs silent product, brand, design, engineering, and visual QA phases routed by disposabl.json, to a measurable $1B-product bar."
---

# Disposabl Studio

Read the project-root `disposabl.json` and the app's `AGENTS.md` first. For a new project, pick platforms and features, scaffold, then read the generated config. [Build workflow](../disposabl-build-app/SKILL.md)

**The bar.** Every product ships a full landing page, a populated multi-pane workspace (or real gameplay), and a brand that no other app in the repo shares. Numeric gates in [Visual QA](../disposabl-visual-qa/SKILL.md) enforce it. Phrases like "clean", "minimal", or "distinctive" never satisfy a gate.

Infer reversible details from the request. For a one-line prompt, choose the buyer, the core workflow, and realistic domain content yourself. Ask only when progress depends on user input, such as missing authorization or a destructive change. Turn reference products into user jobs and interaction patterns with a distinct identity. Reproduce a proprietary design only with permission. Give games original characters, assets, text, music, and levels.

## R0 · The scaffold is plumbing, never design

The generated starter UI is wiring. **Never inherit its layout, starter screens, headers, copy, or styles.** On a new project, delete its view tree before you write the first new screen.

| Keep the behavior and rewire it into your new shell | Delete or replace |
| --- | --- |
| Auth calls, the session, and sign-in and sign-out actions (`auth.ts`) | Every starter view component and its composition, for example `Apps`, `PublicAppView`, `AppDetailView`, `Composer`, `BuildBadge`, `ProvidersView`, and the starter `Pricing` |
| Permission and consent logic (the `ConsentForm` behavior, the OAuth consent route) | The starter header and auth bar (`text account` plus a `logout` button), the greeting, and the starter hero |
| API-key issuance and revocation logic (`ApiKeys`) | The placement of the `LanguagePanel` style, plus starter styles, string keys, and copy |
| Billing and entitlement wiring (`billing.ts`), `StoreUpdate`, the data modules, `t()`, the string catalogs, and the platform and `app.json` host config | Starter assertions in `app.test.contract` for UI you removed |

- **Re-author every retained surface in the new brand.** Sign-In, Account, API Keys, Consent, Billing, Settings, and the language picker keep their behavior and get a new layout, new tokens, and new copy. A starter screen with new colors fails R0.
- **Existing identity** means a brand the user supplied, or a shipped product the user asked you to modify. The starter's look never counts.
- **Editing an existing product:** preserve behavior outside the requested change. **New project:** there is no visual behavior to preserve.
- "Start from the nearest pattern" (the app's `AGENTS.md`, Exact recipes) covers **mechanics only**: auth, data, tests, and platform APIs. It never covers layout or visual composition.
- **Gate:** no starter component name or starter string key renders on `/`, in the workspace, or on account screens. Each screen has exactly one header. A starter auth bar under the marketing nav is a P0.

## 1 · Product and design brief

Write `.exact/studio-brief.md` in the Exact app directory, usually `apps/apps`. Keep it out of Git, assets, and public pages. Keep it to **100 lines or fewer**, in tables and short rows.

| Brief section | Record |
| --- | --- |
| Strategy | Buyer, trigger, first useful result, and reason to return. For games, record input → feedback → reward → escalation. |
| Brand and voice | Name, a one-sentence promise, two voice rules, and the real verbs for the primary actions. |
| Commit Sheet | Palette index and archetype, font-pair index, final token values, signature moments, layout gesture, and twist. [Taste and Brand](../disposabl-taste-brand/SKILL.md#commit-sheet) |
| Landing plan | One row for each of the 8 or more sections: its job, its visual, and its interactive element. [R1](../disposabl-product-craft/SKILL.md#r1--landing-page-grammar) |
| Workspace plan | Shell regions, 5–8 seeded records, KPI formulas, and the state machine with real verbs. [R2 and R3](../disposabl-product-craft/SKILL.md#r2--populated-workspace-first) |
| Screen map | The job and primary action of each route, its required states, and back, retry, or resumed entry. |
| Acceptance Path | The observable acceptance for each enabled target (table below), with consequential assumptions recorded inline. |

### Acceptance Path

| Scenario | Observable result | Evidence |
| --- | --- | --- |
| Fresh arrival | The full landing page renders all sections, and the primary CTA leads into the product. | Full-page captures at 1440 and 390, then drive the CTA. |
| Populated workspace | First sign-in or launch lands in a seeded workspace with every shell region filled. | Workspace capture at 1440×900 and a narrow capture. |
| Main task | A real verb drives the state machine to its result, with logs and metrics updating. | Drive the action and capture each intermediate state. |
| Interruption | A failure keeps safe input, and Retry or exit works. | Trigger a representative failure, then recover. |
| Return | The promised record, setting, session, or score survives. | Reopen across the persistence boundary. |

For games, gameplay starts within **two taps** of cold launch. Stage 1's opening screen teaches movement and jumping through safe geometry. Record progression, pause, failure, retry, and completion.

### Route by the configured platforms and features

| Selection | Acceptance coverage |
| --- | --- |
| `web` | The responsive landing page and workspace, keyboard and touch input, direct entry, and semantic HTML on public routes. |
| `ios`, `android` | Host navigation, lifecycle, accessibility, and touch. iPhone Duo book and laptop postures. Android Material 3 Expressive. |
| `macos`, `linux`, `windows` | Resizable windows, focus, keyboard, and pointer on each host. |
| `api`, `mcp` | Execute a real request, or discover and invoke a real MCP tool. Verify the output and a representative failure. |
| `cli`, `typescript-sdk` | Use the built CLI or import the actual SDK and run a documented operation. |
| `claude-plugin`, `codex-plugin` | Validate each manifest and exercise its MCP discovery path. |
| `authentication` | Session, return, expiry, account management, server-side ownership, and seeding on first sign-in. |
| `payments` | Authentication, real entitlements, purchase and cancellation, and restore on supported stores. |
| Empty feature list | The full flow without sign-in or billing. Seed the local store on first launch. |

The generator includes web, and adds MCP with either plugin. Keep the configured selection unless the user asks to change it.

## 2 · Design

- **Product architecture:** landing grammar (R1), the populated workspace shell (R2), and state machines with real verbs (R3). [Product Craft](../disposabl-product-craft/SKILL.md)
- **Brand:** the palette and font matrix (R4), atmosphere and Exact's visual capabilities (R5), copy and data realism (R6), and platform chrome. [Taste and Brand](../disposabl-taste-brand/SKILL.md)
- **Games:** mechanics, controls, levels, audio, and evidence before implementation. [Game Studio](../disposabl-game-studio/SKILL.md)

## 3 · Build in craft-budget order (R7)

Read the app's `AGENTS.md` and `app.json`. Check syntax with `bun exact.mjs contract vocab <name>` and `bun exact.mjs docs <heading words>` against `.exact/checkout`, or the configured `EXACT` path.

| Pass | Scope | Exit gate |
| --- | --- | --- |
| 1 · Foundation | R0 teardown, `app.forma` with 14 or more tokens, bundled fonts, the route skeleton, and the brand SVG mark | No starter UI renders. Tokens pass `bun exact.mjs forma check .` |
| 2 · Homepage and primary workspace (or core gameplay) | All landing sections, plus the seeded multi-pane workspace or a playable stage. **At least 55% of the `app.contract` craft budget.** | Visual QA scores **8/10 or higher on every axis** and passes the R1 and R2 numeric gates |
| 3 · Behavior | State machines, persistence, and the loading, empty, error, and recovery states. Re-authored account, consent, and API-key screens. | Every Acceptance Path row passes on the running app |
| 4 · Secondary routes | `/pricing`, `/docs`, `/docs/<surface>`, `/compare/<alt>`, `/changelog`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, and the 1200×630 OG image. Build them from landing components. | The served HTML and metadata check out |
| 5 · QA | The full capture matrix, the blind score, and the fix loop | No P0 or P1 findings remain |

**Do not start pass 4 until pass 2 clears its gate.** SEO, AEO, and GEO are required, but they never take budget from the landing page or the workspace.

### R3 · Behavior is the product

- When a real backend is out of scope (compute, deploys, payments, inference), build a **faithful state machine** persisted in Convex. Use real verbs (`Deploy`, `Stop`, `Restart`, `Run Audit`, `Apply Cut`) and realistic intermediate states (`provisioning → booting → running`). Each transition gets plausible timing, generated log lines, and metric changes. [Product Craft](../disposabl-product-craft/SKILL.md#r3--real-verbs-and-state-machines)
- **Banned in any rendered UI chrome:** `Simulate`, `Simulated`, `Sample`, `Preview workspace`, `Preview pricing`, `not yet billed`, `No charges`, `mock`, and `demo`. The only exception is a technical note on `/docs` or `/changelog`. Never ship a control that fakes a failure, such as a "Simulate a timeout" checkbox.
- Keep honesty in **one place**: an "Availability" note in `/docs` or `/changelog`. With payments off, pricing CTAs go to sign-in or contact ("Start free", "Talk to sales"). Never take money or claim a purchase or external side effect that did not happen.
- Reuse authorization and business rules across clients and integrations. Keep secrets out of client config. Keep controls keyboard- and touch-accessible on every host.
- Fix broken primary actions or missing game mechanics before you polish secondary screens.

## 4 · Verify and hand off

Drive the Acceptance Path on the running product, run the [Visual QA](../disposabl-visual-qa/SKILL.md) capture matrix and gates, and fix every P0 and P1. Use the built or installed integration as proof for API, MCP, CLI, SDK, and plugin surfaces. Keep evidence in the app's `.exact/`, recording the target, viewport or device, state, action, and result. Compare the final diff against the brief.

Report the working first journey, the gate results and blind scores, the evidence paths, consequential assumptions, and any targets you could not verify. Deliver through the requested path. [Build workflow](../disposabl-build-app/SKILL.md)

---
name: disposabl-product-craft
description: Design the landing page, the populated workspace, real state machines, screen states, platform workflows, and discoverable public pages for a Disposabl app or website. Use during Studio planning and when improving onboarding, engagement, or developer adoption.
---

# Disposabl Product Craft

Read `disposabl.json` first and keep the selected platforms and features. Record decisions in the Studio brief. Build in the order this skill gives: the **populated workspace** and the **landing page** come first, then states, then secondary routes.

## Strategy

- State who arrives, what they are trying to do right now, and the observable result that proves the product works for them.
- Position with: *For [buyer] who [trigger], [Name] is the [category] that [measurable result], unlike [named alternative], which [specific limitation].* The hero `h1` is the result clause in the buyer's own words. The subhead names the category and the differentiator.
- Reach a real result within 15 seconds of ordinary use. For longer jobs, show meaningful progress within that time.
- Lead with value. Ask for sign-in when it unlocks a real benefit, and preserve the intended destination through sign-in.
- Name the return loop: action, payoff, reason to return. Prefer durable outcomes such as saved work or an improved skill. Add streaks or social mechanics only when they fit the job.
- Give each screen one sentence a user would say, such as "I want to see where this build failed." Map arrival → action → result → next move → exit.

## R2 · Populated workspace first

Design the **populated** workspace before any empty state. A signed-in workspace is an app shell, **never a centered column or a single card.**

### Desktop shell (900px and wider)

| Region | Contents |
| --- | --- |
| Left sidebar, 232–264px, persistent | Brand mark, workspace switcher, 5–7 nav items with `symbol:` icons and counts, a **usage or plan meter** with a progress bar, and a user menu at the foot. |
| Top bar | Breadcrumb, a **⌘K search** or command field, an environment or region selector, and the primary action (`buttonStyle="bordered-prominent"`). |
| KPI strip | **4 metric tiles**. Each has a value, a unit, a delta, and an **inline SVG sparkline**. |
| Primary collection | A table or list of **5–8 realistic domain records** with at least 3 distinct statuses. Badges use color plus shape. Headers sort and filter, and the selected row is visible. |
| Right inspector, 360–420px | Selected-record metadata in a `dl`, a **live activity or log stream** that appends while a job runs, an **inline SVG chart**, contextual actions, and a danger zone. |
| Below the collection | An activity feed or a time-series SVG chart (area, bar, or timeline). |

### Creative pro tools: an obsidian workstation

For video, audio, design, 3D, and photo tools, default to a **true dark workstation**: media bin or asset browser, a central canvas or viewer, a **multi-track timeline** with playhead and timecode, a properties inspector, an **AI co-pilot dock** with suggested edits, and a transport bar. Never ship a light screen with three gray buttons. Use dense, precise type, tabular timecode, and accent color reserved for the playhead, the selection, and record or live states.

### Narrow screens and foldables

- **Under 900px** (read `width` from `exactViewport()`): native bottom tabs (or a root tab bar), the collection as a list, the selected record as a pushed detail, and the inspector and filters as sheets. Keep the KPI strip as a horizontally scrolling row.
- **iPhone Duo (required whenever `ios` is enabled).** Follow `recipes/foldables.md`. In **book fold** (`horizontalViewportSegments == 2`), put the collection or navigation on the leading segment (`0 0`) and the inspector or editor on the trailing segment (`1 0`, `navigationBar=(book ? "none" : "auto")`). In **laptop fold** (`verticalViewportSegments == 2`), put the viewer or canvas on the top segment (`0 0`) and controls, composer, or timeline on the bottom segment (`0 1`). Never place a control across the hinge. Keep pane instances stable so editing state survives a posture change.

### Seeded records and coherent metrics

- **Seed 5–8 records on first sign-in** (or on first launch with `--features none`), owned by the user, with realistic names (`api-gateway-staging`, `ml-train-a100-03`, `Q3 Launch Teaser v4`). Vary status, age, size, and owner so the first screen is full. A "Reset workspace" item in Settings restores the seed. Keep seeds out of billing and analytics. Never label them as samples.
- **The numbers must reconcile.** KPI totals equal the sum of the table rows, cost equals rate × hours, percentages come from the shown counts, and sparklines end at the displayed value. Use timestamps relative to now.
- **Never invent social proof.** No fake customer logos, named testimonials, funding claims, or awards. Product metrics inside the workspace are required.

## R3 · Real verbs and state machines

When the real backend is out of scope, model the product's lifecycle as a persisted Convex state machine. Never use disclaimers.

| Domain | Verbs | States |
| --- | --- | --- |
| Compute or sandboxes | `Launch`, `Stop`, `Restart`, `Snapshot` | `provisioning → booting → running → stopping → stopped`, plus `failed` |
| Deploys or CI | `Deploy`, `Promote`, `Roll back` | `queued → building → deploying → live`, or `failed → rolled back` |
| Audits or security | `Run Audit`, `Apply Fix` | `queued → analyzing → findings → patched` |
| Video or media | `Import`, `Apply Cut`, `Export` | `importing → transcoding → ready → rendering → exported` |
| AI or agents | `Run`, `Approve`, `Retry` | `queued → thinking → tool call → awaiting approval → done` |

- Each transition takes a plausible 400–2500ms, appends generated log lines, and updates the KPIs, the sparklines, and the meter.
- Show failure through a **seeded record that is already in a failed state**, with a real `Retry` or `Roll back`. Never add a "Simulate failure" control.
- **Banned in UI chrome:** `Simulate`, `Simulated`, `Sample`, `Preview workspace`, `Preview pricing`, `not yet billed`, `No charges`, `mock`, and `demo`. The only exception is a technical note on `/docs` or `/changelog`. Availability honesty lives in that one note.

## Design every meaningful state

| State | Visible behavior | Acceptance example |
| --- | --- | --- |
| Populated (design first) | Every shell region is filled from the seed. The next sensible action is visible. | First sign-in shows KPIs, 5–8 rows, and an open inspector. |
| Active | Live transitions, logs, and metric updates. State holds across navigation and reload. | `Deploy` steps through each state and survives a reload. |
| Loading | Space for the content is reserved, and the surrounding context stays usable. Duplicate submissions are blocked. | A slow save keeps the draft and shows that it is saving. |
| Error | The screen says what failed and offers a valid recovery. Input and context are preserved. | The failed seeded record's `Retry` reaches `live`. |
| Empty | Explains the specific absence and offers a next step. | Filtered zero offers to clear the filters. A cleared workspace offers create or import. |

Distinguish first launch, filtered zero, denied access, offline, and failed requests whenever their recovery differs. For mutations, define what confirms success and what an interrupted or repeated action does. Reconcile optimistic UI with the real outcome. During a background refresh, keep existing content visible, and scope errors to what failed (a row, a pane).

## R1 · Landing page grammar

Applies to every public web front door: B2B SaaS, infrastructure, consumer web, and the landing pages of native apps. The public `/` ships **at least 8 substantive `section` landmarks**, in this order unless the brief justifies a swap:

1. **Sticky glass navigation:** `position="sticky"` with `backdrop-filter`, mark, 4–5 links, a secondary link, and the primary action.
2. **Hero:** an eyebrow chip, a concrete 6–9 word headline, a two-line subhead, and two CTAs. Beside or below it sits a **large interactive product mockup built from the real workspace components** with seeded data, at least 520px tall at 1440px wide and lit by a glow layer. For native apps, use device-framed screens rendered from the real components.
3. **Proof or metrics band:** 4 product metrics with units (p50 latency, regions, uptime, boot time), or an integrations strip of drawn SVG marks.
4. **Asymmetric feature bento:** at least 5 tiles of **unequal** size on a CSS grid. Each tile has its own bespoke SVG or live mini-UI, never an icon plus a paragraph.
5. **Architecture or workflow diagram:** an inline SVG with at least 4 nodes and labelled connectors, drawn in on entrance.
6. **Two deep-feature chapters:** alternating left and right, each with an **interactive** demo such as a cost calculator, a streaming log, an editor, or a timeline scrubber.
7. **Code, CLI, SDK, or MCP tabs** with syntax-colored tokens and a response pane, or a platform or ecosystem grid for non-developer products.
8. **Pricing plus a competitor matrix:** 3 transparent tiers with a highlighted middle tier and the metered unit explained. Below them, a comparison matrix against **3–5 named real alternatives plus DIY** across 6–8 buyer decision rows.
9. **Interactive FAQ (for AEO), a final atmospheric CTA band, and a full 4-column footer** with a status dot, product, developer, company, and legal links.

**Numeric gates at 1440px:** full-page height ≥ **3200px**, at least **6 bespoke inline SVGs**, at least **3 sections with non-flat lighting or depth backgrounds**, and no two adjacent sections sharing a layout. The nav, the footer, repeated strips, and filler cards count as 0. Do not cram the whole product into the first viewport. The hero earns the scroll, and every section below it has its own job.

### Developer proof

- Use snippet tabs labelled **CLI · TypeScript · cURL · MCP** for the enabled surfaces, derived from generated interfaces. Run one real rate-limited call and show its response. When live execution is unavailable, show the response captured from a real invocation at build time, with no disclaimer label. Put a copyable quickstart next to it.
- Define 3–5 core nouns and verbs once. CLI, REST, the TypeScript SDK, and MCP share operation names, semantics, permissions, results, and errors. Publish a parity table in `/docs` with operations as rows and surfaces as columns.
- With `authentication` off, put the enabled API, MCP, and CLI behind a public, rate-limited free tier with read-only data, isolated from private data. In the handoff, name enabling `authentication` as the step to account-backed usage.
- Use public credentials only, and keep private keys and data out of examples. Link the docs, status, security, and support pages that actually exist.

### Pricing and competitors

- Derive tiers from the real marginal cost driver. Name the metered unit, enforce the free-tier limit, explain Pro usage and limits, and specify the Enterprise offer. Show currency, interval, included usage, and the plan action.
- Show real prices when the user supplies them or `payments` is enabled with configured offers. With payments off, show the same tier structure with CTAs to sign-in or contact ("Start free", "Talk to sales"). Never claim a charge.
- Build the matrix as a semantic `table` with a `caption` and `th scope="col"`. Verify dated claims against primary docs, and mark an unknown cell **Unverified (as of YYYY-MM)**.

## Consumer mobile and desktop

Applies when `ios`, `android`, `macos`, `windows`, or `linux` is enabled. The product job stays the same across hosts, and navigation and controls adapt to each.

- Phones: system back and dismiss, safe areas, adequately sized targets, layouts that survive the keyboard, and the current action always reachable. Desktop: resizable windows, keyboard traversal and shortcuts, and the full R2 shell on wide windows.
- Ask for OS permission right before a feature needs it, and give a useful recovery when it is denied or revoked.
- With `authentication`: account deletion in Account or Settings, with confirmation, the outcome, and honest retention language, plus a web request path where Play requires one. [Apple](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/) · [Google Play](https://support.google.com/googleplay/android-developer/answer/13327111)
- Use native purchase and restore where the storefront requires them. Keep external billing or sideload calls to action out of storefronts that disallow them. [App Review](https://developer.apple.com/app-store/review/guidelines/) · [Play payments](https://support.google.com/googleplay/android-developer/answer/9858738)
- Test canceling sign-in, re-entry after a restart, session expiry, and separation between accounts. With billing, test purchase cancellation and the resulting entitlement in authorized test environments.

## SEO, AEO, and GEO (build pass 4)

Ship these after the landing page and the workspace pass their gates. Build them from landing components, thin and templated. Keep account pages and private data out of public render output. Crawler metadata is for discovery, never access control.

- Default public routes to `render=build` (Convex static hosting). Supply `pages=` for enumerable parameterized routes. Use `render=request` or `render=cached` only with a deployed Exact dynamic renderer.
- Publish `/`, `/pricing`, `/docs`, `/docs/<surface>` for each enabled surface, `/compare/<alternative>` for the strongest competitor, and `/changelog`. Ship root-level static `/sitemap.xml` (canonical public routes), `/robots.txt` (allow public pages, disallow workspace paths), and `/llms.txt` (a Markdown summary, the pricing unit, and a docs index).
- Render a **1200×630** Open Graph image at build time from the brand SVG and the hero headline. Reserve the square icon for launcher and manifest assets.
- Give each public route a Contract `head`. Exact emits the canonical, Open Graph, and Twitter tags from it:

```contract
routes nav
  home "/" render=build

component Buildroom
  view
    main
      head title="Build logs for app teams | Buildroom" description="Find the failing step in an app build and share the relevant log." image="https://example.com/assets/buildroom-share.png" canonical="https://example.com/"
      h1 "Find the failing step in a build"
```

- Reserve `app.json` → `host.web.head` for site-wide extras: JSON-LD, preconnects, allowed meta, and the brand stylesheet. Exact rejects overrides of its own tags there.
- Use landmarks (`header`, labelled `nav`, `main`, labelled `section`), a logical `h1`–`h3` outline, `table` for comparable facts, and `dl` for term–value pairs. Put the buyer's search language in the title, the `h1`, the opening answer, and link text.
- **AEO:** under each genuine buyer question, a self-contained answer of 40–60 words, in an accessible accordion (a labelled button with `aria-expanded` toggling component state). Follow it with the real action or docs link.
- **GEO:** state the name, category, audience, pricing, and differentiators in visible content, consistently across pages. Add truthful site-wide `Organization` and `SoftwareApplication` JSON-LD. Use `FAQPage` only on documents whose visible Q&A matches it, and keep it out of the global manifest.

```json
{ "script": { "type": "application/ld+json", "text": { "@context": "https://schema.org", "@type": "Organization", "name": "Buildroom", "url": "https://example.com/" } } }
```

- Fetch the served HTML for `/` and one secondary route. Check the body, metadata, canonical host, share-image response, and status or robots behavior. Never invent reviews, prices, affiliations, or ranking claims. [Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## Check the design as one journey

- Arrive as a new user, scroll the full landing page, follow the CTA, and land in a populated workspace. Name the first useful result without reading the brief.
- Drive a real verb through every intermediate state. Confirm the logs, KPIs, and table stay mathematically consistent.
- Run a return visit and confirm the product remembers what it promised.
- Stress the primary screen with a long name, 8 records, and an error. The next action stays obvious in each case.

Recheck everything with [disposabl-visual-qa](../disposabl-visual-qa/SKILL.md).

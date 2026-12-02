---
name: disposabl-build-app
description: Scaffold Disposabl Exact projects, replace the starter UI with the product's own, run the local or Boat development workflow, and deliver tested builds or pull request previews.
---

# Build a Disposabl app

## Scaffold

Honor explicit platforms and features. Choose both flags before running setup.

| Request with no named platform | Default |
| --- | --- |
| Game or consumer mobile app | `--platforms android,ios` |
| SaaS, dashboard, website, landing page, internal tool, or developer infrastructure | `--platforms web` |

Web is always included. Add `api`, `mcp`, `cli`, or `typescript-sdk` only when the user asks for them or the product targets developers. Pick the surfaces that serve the named job, such as REST for "an API for build logs." Add `macos`, `linux`, `windows`, or plugins only on request. The generator adds MCP for an enabled plugin.

| Product needs | Feature flag | Where first-run records are seeded |
| --- | --- | --- |
| Offline app or game | `--features none` | The local persisted store, on first launch |
| Account-free online product | `--features none` | The local store, or a public read-only dataset |
| Accounts, or a per-user workspace | `--features authentication` | Convex, owned by the user, on first sign-in |
| Billing | `--features authentication,payments` | Convex, on first sign-in, excluded from billing |

From the workspace, run `bunx create-disposabl-app@latest <slug> --platforms <platforms> --features <features> </dev/null`.

Disposabl checks the GitHub and Convex connections on the signed-in account before starting Boat. Use the supplied sandbox session. If a connection was revoked, share its provider link, and after authorization resume the same slug with `--resume`. If the sandbox session or setup fails, report the error and keep the resumable workspace.

After setup saves the slug and service origin, commit the scaffold locally. Hold the first push until the app is tested. For a requested PR on a new repo with no remote base, seed the intended base with the scaffold, then open the preview PR from the tested branch.

## Replace the starter UI immediately (R0)

Right after scaffolding, before you write any product screen:

1. Delete the starter's view tree, header, greeting, styles, and starter string keys. [R0](../disposabl-studio/SKILL.md#r0--the-scaffold-is-plumbing-never-design)
2. Keep the plumbing: auth and session calls, consent and permission logic, API-key logic, billing and entitlements, `StoreUpdate`, data modules, `t()`, and host config. Rewire each into the new shell.
3. Re-author Sign-In, Account, API Keys, Consent, and Settings in the new brand.
4. Replace starter assertions in `app.test.contract` and `workspace.test.contract` with checks for the flows you built. Keep tests for behavior the app still ships.

**`--features none` apps.** Keep `apps/apps/app.ts` with `export const grants = '';` and `export function answer(source: never): never { throw new Error(String(source)); }` when the app has no data sources. Remove the starter auth wiring, the account screens, and the auth env declarations in `app.json`.

## Build and verify

- Read `disposabl.json`. Follow the brief, design, and craft-budget build passes in [disposabl-studio](../disposabl-studio/SKILL.md). Build and verify the homepage and the primary workspace (or core gameplay) before any secondary route.
- If this skill was loaded by URL and the local suite is missing, resolve sibling skills against the same upstream URL.
- In Boat, run `disposabl-preview` from `packages/backend` to get an isolated Convex deployment and refreshed preview access. For a local backend, run `CONVEX_AGENT_MODE=anonymous bun run dev`.
- If `generate:platforms` returns `PLATFORM_BREAKING_CHANGE_APPROVAL_REQUIRED` because an exposed `platforms: true` function or its arguments were removed or changed incompatibly, get explicit user confirmation before you rerun with `--accept-breaking`.
- Test the finished changes and complete [Visual QA](../disposabl-visual-qa/SKILL.md) on every enabled client before delivery. In Boat, run web and local tests, and use GitHub Actions for native builds. A native runtime check requires running the app on the target host. Record any runtime evidence you could not collect.
- Ship the iOS App Store icon as a **1024×1024 opaque RGB PNG with no alpha channel**. [Opaque App Icon Rule](../disposabl-taste-brand/SKILL.md#opaque-app-icon-rule)

## Deliver through the requested path

| Request | Action |
| --- | --- |
| Local changes, or no delivery requested | Leave the tested work local. |
| Push or production delivery | Push the tested commit to the requested branch. If no branch is named, push to the current branch, or to the repo's production branch for a production release. |
| PR or preview | Use a worktree and a branch from the intended base. Push the tested branch and open its PR to start preview CI. |

For a pushed candidate, use `gh` to verify CI on that exact commit. Run these from the app directory with the slug and service origin from `disposabl.json`:

- Production links: `bun run disposabl --origin <serviceOrigin> apps get --appSlug <appSlug>`
- Preview links: `bun run disposabl --origin <serviceOrigin> previews get --previewSlug <appSlug>--pr-<number>`

Share the verified delivery links, or the failing CI step.

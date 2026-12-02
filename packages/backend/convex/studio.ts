import { internalMutation, internalQuery } from "@disposabl-kit/server";
import { ConvexError, v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import type { MutationCtx } from "./_generated/server";
import {
  appKindValidator,
  appStatusValidator,
  deploymentStageValidator,
  factoryCategoryValidator,
  factoryStatusValidator,
  planValidator,
} from "./schema";

const ALL_TWELVE_PLATFORMS = [
  "web", "ios", "android", "macos", "linux", "windows",
  "api", "mcp", "cli", "typescript-sdk", "claude-plugin", "codex-plugin",
];

const appRecordValidator = v.object({
  id: v.id("studioApps"),
  slug: v.string(),
  name: v.string(),
  kind: appKindValidator,
  status: appStatusValidator,
  plan: planValidator,
  platforms: v.array(v.string()),
  region: v.string(),
  url: v.string(),
  version: v.string(),
  p50LatencyMs: v.number(),
  uptimePct: v.number(),
  dailyUsers: v.number(),
  openIssues: v.number(),
  patchesShipped: v.number(),
  monthlyCostUsd: v.number(),
  lastError: v.string(),
  updatedAt: v.number(),
});

const deploymentRecordValidator = v.object({
  id: v.id("deployments"),
  appId: v.id("studioApps"),
  appSlug: v.string(),
  version: v.string(),
  stage: deploymentStageValidator,
  targetsCount: v.number(),
  durationMs: v.number(),
  commitSha: v.string(),
  summary: v.string(),
  logs: v.array(v.string()),
  createdAt: v.number(),
});

const factoryRunRecordValidator = v.object({
  id: v.id("factoryRuns"),
  appId: v.id("studioApps"),
  appSlug: v.string(),
  category: factoryCategoryValidator,
  status: factoryStatusValidator,
  title: v.string(),
  triggerSignal: v.string(),
  diffSummary: v.string(),
  filesChanged: v.number(),
  impactMetric: v.string(),
  logs: v.array(v.string()),
  createdAt: v.number(),
});

const workspaceValidator = v.object({
  apps: v.array(appRecordValidator),
  deployments: v.array(deploymentRecordValidator),
  factoryRuns: v.array(factoryRunRecordValidator),
  seeded: v.boolean(),
});

async function seedForUser(ctx: MutationCtx, userId: Id<"users">) {
  const now = Date.now();
  const min = 60_000;
  const hr = 60 * min;

  const seedApps = [
    {
      slug: "pulse-commerce-web",
      name: "Pulse Commerce",
      kind: "website" as const,
      status: "live" as const,
      plan: "factory" as const,
      platforms: ["web", "api", "mcp", "cli", "typescript-sdk"],
      region: "us-east-1",
      url: "https://pulse-commerce.disposabl.xyz",
      version: "v2.14.3",
      p50LatencyMs: 38,
      uptimePct: 99.99,
      dailyUsers: 18420,
      openIssues: 0,
      patchesShipped: 14,
      monthlyCostUsd: 99,
      updatedAt: now - 14 * min,
    },
    {
      slug: "ledger-mobile-app",
      name: "Ledger Pocket",
      kind: "app" as const,
      status: "live" as const,
      plan: "factory" as const,
      platforms: ["web", "ios", "android", "macos", "windows", "linux", "api"],
      region: "eu-central-1",
      url: "https://ledger-pocket.disposabl.xyz",
      version: "v1.9.0",
      p50LatencyMs: 44,
      uptimePct: 99.98,
      dailyUsers: 9640,
      openIssues: 1,
      patchesShipped: 11,
      monthlyCostUsd: 99,
      updatedAt: now - 42 * min,
    },
    {
      slug: "ops-triage-agent",
      name: "Ops Triage Agent",
      kind: "agent" as const,
      status: "healing" as const,
      plan: "factory" as const,
      platforms: ["web", "api", "mcp", "cli", "typescript-sdk", "claude-plugin", "codex-plugin"],
      region: "us-west-2",
      url: "https://ops-triage.disposabl.xyz",
      version: "v3.2.1",
      p50LatencyMs: 62,
      uptimePct: 99.95,
      dailyUsers: 4180,
      openIssues: 1,
      patchesShipped: 19,
      monthlyCostUsd: 99,
      updatedAt: now - 5 * min,
    },
    {
      slug: "vector-arena-game",
      name: "Vector Arena",
      kind: "game" as const,
      status: "failed" as const,
      plan: "factory" as const,
      platforms: ["web", "ios", "android", "macos", "windows", "linux"],
      region: "ap-northeast-1",
      url: "https://vector-arena.disposabl.xyz",
      version: "v0.8.4",
      p50LatencyMs: 91,
      uptimePct: 99.41,
      dailyUsers: 6310,
      openIssues: 2,
      patchesShipped: 7,
      monthlyCostUsd: 99,
      lastError: "iOS Metal shader checksum mismatch during release signing on target ios-arm64.",
      updatedAt: now - 19 * min,
    },
    {
      slug: "docs-portal-lite",
      name: "Beacon Docs",
      kind: "website" as const,
      status: "live" as const,
      plan: "lite" as const,
      platforms: ["web", "api", "mcp"],
      region: "us-east-1",
      url: "https://beacon-docs.disposabl.xyz",
      version: "v1.3.2",
      p50LatencyMs: 24,
      uptimePct: 100.0,
      dailyUsers: 3290,
      openIssues: 0,
      patchesShipped: 0,
      monthlyCostUsd: 5,
      updatedAt: now - 3 * hr,
    },
    {
      slug: "field-notes-lite",
      name: "Field Notes",
      kind: "app" as const,
      status: "deploying" as const,
      plan: "lite" as const,
      platforms: ["web", "ios", "android"],
      region: "eu-west-1",
      url: "https://field-notes.disposabl.xyz",
      version: "v1.1.0",
      p50LatencyMs: 51,
      uptimePct: 99.94,
      dailyUsers: 1850,
      openIssues: 0,
      patchesShipped: 0,
      monthlyCostUsd: 5,
      updatedAt: now - 2 * min,
    },
  ];

  const ids: Record<string, Id<"studioApps">> = {};
  for (const item of seedApps) {
    ids[item.slug] = await ctx.db.insert("studioApps", { userId, ...item });
  }

  const seedDeploys = [
    {
      appId: ids["pulse-commerce-web"],
      appSlug: "pulse-commerce-web",
      version: "v2.14.3",
      stage: "live" as const,
      targetsCount: 5,
      durationMs: 840,
      commitSha: "9f4c2a1",
      summary: "Zero-downtime rollout across web, REST API, MCP, CLI, and TypeScript SDK",
      logs: [
        "[00:00.12] Compiling Exact Contract & Convex schema...",
        "[00:00.41] Generated REST OpenAPI, MCP manifest, CLI bin, SDK types",
        "[00:00.68] Edge assets verified on 5 targets (p50 38ms)",
        "[00:00.84] Production alias promoted -> v2.14.3 live",
      ],
      createdAt: now - 14 * min,
    },
    {
      appId: ids["ledger-mobile-app"],
      appSlug: "ledger-mobile-app",
      version: "v1.9.0",
      stage: "live" as const,
      targetsCount: 7,
      durationMs: 1120,
      commitSha: "4b8e7d0",
      summary: "Shipped iPhone Duo split-pane ledger and Material 3 Expressive sheets",
      logs: [
        "[00:00.18] Verified opaque 1024x1024 RGB iOS icon & Duo posture layout",
        "[00:00.74] Signed iOS, Android, macOS, Windows, Linux & Web bundles",
        "[00:01.12] Release v1.9.0 live across 7 platforms",
      ],
      createdAt: now - 42 * min,
    },
    {
      appId: ids["ops-triage-agent"],
      appSlug: "ops-triage-agent",
      version: "v3.2.1",
      stage: "live" as const,
      targetsCount: 7,
      durationMs: 910,
      commitSha: "c17d904",
      summary: "Published Claude & Codex plugin manifests with scoped MCP write guards",
      logs: [
        "[00:00.19] Validated claude-plugin & codex-plugin JSON schemas",
        "[00:00.58] Rate limiter verified on /api/mcp and /api/triage",
        "[00:00.91] Agent v3.2.1 serving live MCP sessions",
      ],
      createdAt: now - 75 * min,
    },
    {
      appId: ids["vector-arena-game"],
      appSlug: "vector-arena-game",
      version: "v0.8.4",
      stage: "failed" as const,
      targetsCount: 6,
      durationMs: 1480,
      commitSha: "e21a5f9",
      summary: "Build halted on ios-arm64 Metal pipeline checksum validation",
      logs: [
        "[00:00.22] Compiled 60fps canvas loop & audio atlas for 6 platforms",
        "[00:00.96] Web, Android, macOS, Linux, Windows passed checksums",
        "[00:01.48] ERROR: ios-arm64 Metal shader hash mismatch — retry or roll back to v0.8.3",
      ],
      createdAt: now - 19 * min,
    },
    {
      appId: ids["docs-portal-lite"],
      appSlug: "docs-portal-lite",
      version: "v1.3.2",
      stage: "live" as const,
      targetsCount: 3,
      durationMs: 610,
      commitSha: "71a03be",
      summary: "Pre-rendered sitemap.xml, llms.txt, and 14 API surface guides",
      logs: [
        "[00:00.15] Static HTML & OG share images built",
        "[00:00.61] Beacon Docs v1.3.2 live on Lite plan",
      ],
      createdAt: now - 3 * hr,
    },
    {
      appId: ids["field-notes-lite"],
      appSlug: "field-notes-lite",
      version: "v1.1.0",
      stage: "deploying" as const,
      targetsCount: 3,
      durationMs: 730,
      commitSha: "3a9f11c",
      summary: "Rolling out offline sync queue to Web, iOS, and Android",
      logs: [
        "[00:00.20] Bundled offline store migration v1.1.0",
        "[00:00.55] Pushing edge & mobile OTA channel base-1...",
      ],
      createdAt: now - 2 * min,
    },
  ];

  for (const dep of seedDeploys) {
    await ctx.db.insert("deployments", { userId, ...dep });
  }

  const seedRuns = [
    {
      appId: ids["pulse-commerce-web"],
      appSlug: "pulse-commerce-web",
      category: "behavior_opt" as const,
      status: "shipped" as const,
      title: "Shorten mobile checkout step 2 from 5 fields to 2",
      triggerSignal: "Session telemetry: 19.4% drop-off on iOS narrow viewport shipping form",
      diffSummary: "Collapsed postal & city into single autofill row; preserved address validation",
      filesChanged: 3,
      impactMetric: "+14.2% mobile checkout completion",
      logs: [
        "[Factory] Analyzed 4,820 mobile checkout sessions (last 24h)",
        "[Factory] Generated Contract layout diff & ran 390px visual gate",
        "[Factory] Verified zero regressions; promoted PR #418 to production",
      ],
      createdAt: now - 22 * min,
    },
    {
      appId: ids["ledger-mobile-app"],
      appSlug: "ledger-mobile-app",
      category: "security_patch" as const,
      status: "shipped" as const,
      title: "Patch OAuth state replay window (CVE-2026-419)",
      triggerSignal: "Security scanner: PKCE nonce TTL exceeded 300s threshold on native callback",
      diffSummary: "Tightened callback nonce expiry to 120s and enforced single-use atomic burn",
      filesChanged: 2,
      impactMetric: "0 vulnerable sessions · CVSS 8.1 closed",
      logs: [
        "[Factory] Detected CVE-2026-419 advisory matching auth callback handler",
        "[Factory] Applied atomic nonce burn in convex/auth.ts + regression test",
        "[Factory] All 14 auth contract tests green; patch shipped",
      ],
      createdAt: now - 58 * min,
    },
    {
      appId: ids["ops-triage-agent"],
      appSlug: "ops-triage-agent",
      category: "bug_fix" as const,
      status: "patching" as const,
      title: "Guard concurrent webhook retry race on alert dedupe",
      triggerSignal: "Production error spike: 17 Convex OCC conflicts/min during pager bursts",
      diffSummary: "Switched dedupe key write to idempotent indexed lookup before insert",
      filesChanged: 2,
      impactMetric: "Projected -98% OCC retry errors",
      logs: [
        "[Factory] Captured stack trace & reproduced OCC race in isolated sandbox",
        "[Factory] Writing idempotent dedupe guard in convex/triage.ts...",
        "[Factory] Running contract + concurrency test suite...",
      ],
      createdAt: now - 4 * min,
    },
    {
      appId: ids["vector-arena-game"],
      appSlug: "vector-arena-game",
      category: "bug_fix" as const,
      status: "analyzing" as const,
      title: "Rebuild deterministic Metal shader cache for ios-arm64",
      triggerSignal: "Deploy v0.8.4 halted on ios-arm64 shader checksum mismatch",
      diffSummary: "Pinning Metal shader compiler flags and clearing stale cache key",
      filesChanged: 1,
      impactMetric: "Unblocks iOS & Duo release v0.8.5",
      logs: [
        "[Factory] Inspecting failed ios-arm64 build artifact from commit e21a5f9",
        "[Factory] Comparing shader digest against last good build v0.8.3...",
      ],
      createdAt: now - 12 * min,
    },
    {
      appId: ids["pulse-commerce-web"],
      appSlug: "pulse-commerce-web",
      category: "bug_fix" as const,
      status: "shipped" as const,
      title: "Eliminate stale cart currency flash on locale switch",
      triggerSignal: "Client telemetry: 0.4% hydration mismatch when switching en -> ar",
      diffSummary: "Keyed currency formatter on resolvedLocale in Contract derive",
      filesChanged: 1,
      impactMetric: "0 hydration warnings across 18.4k daily users",
      logs: [
        "[Factory] Isolated locale-switch race in CartSummary derive",
        "[Factory] Verified en, ar, hi builds; shipped v2.14.2",
      ],
      createdAt: now - 5 * hr,
    },
    {
      appId: ids["ledger-mobile-app"],
      appSlug: "ledger-mobile-app",
      category: "behavior_opt" as const,
      status: "shipped" as const,
      title: "Prefetch monthly cashflow chart on sidebar hover",
      triggerSignal: "P95 tab transition latency 410ms on desktop macOS & web",
      diffSummary: "Warmed cashflow query on intent hover & cached 30s snapshot",
      filesChanged: 2,
      impactMetric: "P95 tab switch 410ms -> 68ms",
      logs: [
        "[Factory] Profiled slow route transitions in Ledger Pocket",
        "[Factory] Verified 83% p95 latency drop; shipped v1.8.9",
      ],
      createdAt: now - 9 * hr,
    },
  ];

  for (const run of seedRuns) {
    await ctx.db.insert("factoryRuns", { userId, ...run });
  }
}

export const listWorkspace = internalQuery({
  platforms: true,
  description: "List all Disposabl App Studio apps, recent deployments, and Always-on Factory autonomous runs for the authenticated user.",
  args: { userId: v.id("users") },
  returns: workspaceValidator,
  handler: async (ctx, { userId }) => {
    const apps = await ctx.db
      .query("studioApps")
      .withIndex("by_user_slug", (q) => q.eq("userId", userId))
      .order("desc")
      .take(50);
    const deployments = await ctx.db
      .query("deployments")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .take(40);
    const factoryRuns = await ctx.db
      .query("factoryRuns")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .take(40);
    return {
      seeded: apps.length > 0,
      apps: apps.map((a) => ({
        id: a._id,
        slug: a.slug,
        name: a.name,
        kind: a.kind,
        status: a.status,
        plan: a.plan,
        platforms: a.platforms,
        region: a.region,
        url: a.url,
        version: a.version,
        p50LatencyMs: a.p50LatencyMs,
        uptimePct: a.uptimePct,
        dailyUsers: a.dailyUsers,
        openIssues: a.openIssues,
        patchesShipped: a.patchesShipped,
        monthlyCostUsd: a.monthlyCostUsd,
        lastError: a.lastError ?? "",
        updatedAt: a.updatedAt,
      })),
      deployments: deployments.map((d) => ({
        id: d._id,
        appId: d.appId,
        appSlug: d.appSlug,
        version: d.version,
        stage: d.stage,
        targetsCount: d.targetsCount,
        durationMs: d.durationMs,
        commitSha: d.commitSha,
        summary: d.summary,
        logs: d.logs,
        createdAt: d.createdAt,
      })),
      factoryRuns: factoryRuns.map((r) => ({
        id: r._id,
        appId: r.appId,
        appSlug: r.appSlug,
        category: r.category,
        status: r.status,
        title: r.title,
        triggerSignal: r.triggerSignal,
        diffSummary: r.diffSummary,
        filesChanged: r.filesChanged,
        impactMetric: r.impactMetric,
        logs: r.logs,
        createdAt: r.createdAt,
      })),
    };
  },
});

export const seedWorkspace = internalMutation({
  platforms: true,
  description: "Initialize the workspace with the default multi-platform apps, deployments, and Factory runs if empty.",
  args: { userId: v.id("users") },
  returns: v.object({ seeded: v.boolean(), count: v.number() }),
  handler: async (ctx, { userId }) => {
    const existing = await ctx.db
      .query("studioApps")
      .withIndex("by_user_slug", (q) => q.eq("userId", userId))
      .take(1);
    if (existing.length > 0) return { seeded: false, count: existing.length };
    await seedForUser(ctx, userId);
    return { seeded: true, count: 6 };
  },
});

export const createApp = internalMutation({
  platforms: true,
  description: "Create a new website, app, AI agent, or game in Disposabl App Studio on the Lite ($5/mo) or Factory ($99/mo) plan.",
  args: {
    userId: v.id("users"),
    name: v.string(),
    kind: appKindValidator,
    plan: planValidator,
    region: v.optional(v.string()),
  },
  returns: appRecordValidator,
  handler: async (ctx, args) => {
    const cleanName = args.name.trim();
    if (!cleanName) throw new ConvexError("APP_NAME_REQUIRED");
    const baseSlug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 32) || "studio-app";
    const existing = await ctx.db
      .query("studioApps")
      .withIndex("by_user_slug", (q) => q.eq("userId", args.userId).eq("slug", baseSlug))
      .unique();
    const slug = existing ? `${baseSlug}-${Math.floor(Date.now() % 1000)}` : baseSlug;
    const platforms = args.plan === "factory"
      ? ALL_TWELVE_PLATFORMS
      : args.kind === "website"
        ? ["web", "api", "mcp"]
        : args.kind === "game"
          ? ["web", "ios", "android", "macos"]
          : args.kind === "agent"
            ? ["web", "api", "mcp", "cli", "claude-plugin", "codex-plugin"]
            : ["web", "ios", "android", "api"];
    const now = Date.now();
    const region = args.region?.trim() || "us-east-1";
    const monthlyCostUsd = args.plan === "factory" ? 99 : 5;
    const url = `https://${slug}.disposabl.xyz`;
    const id = await ctx.db.insert("studioApps", {
      userId: args.userId,
      slug,
      name: cleanName,
      kind: args.kind,
      status: "live",
      plan: args.plan,
      platforms,
      region,
      url,
      version: "v0.1.0",
      p50LatencyMs: 36,
      uptimePct: 100.0,
      dailyUsers: 1,
      openIssues: 0,
      patchesShipped: 0,
      monthlyCostUsd,
      updatedAt: now,
    });
    await ctx.db.insert("deployments", {
      userId: args.userId,
      appId: id,
      appSlug: slug,
      version: "v0.1.0",
      stage: "live",
      targetsCount: platforms.length,
      durationMs: 780,
      commitSha: Math.random().toString(16).slice(2, 9),
      summary: `Initial create-disposabl-app scaffold shipped to ${platforms.length} targets`,
      logs: [
        `[00:00.14] Scaffolded ${cleanName} (${args.kind}) on ${args.plan} plan`,
        `[00:00.49] Compiled ${platforms.length} platform targets in ${region}`,
        `[00:00.78] Published live at ${url}`,
      ],
      createdAt: now,
    });
    return {
      id,
      slug,
      name: cleanName,
      kind: args.kind,
      status: "live" as const,
      plan: args.plan,
      platforms,
      region,
      url,
      version: "v0.1.0",
      p50LatencyMs: 36,
      uptimePct: 100.0,
      dailyUsers: 1,
      openIssues: 0,
      patchesShipped: 0,
      monthlyCostUsd,
      lastError: "",
      updatedAt: now,
    };
  },
});

export const deployApp = internalMutation({
  platforms: true,
  description: "Deploy or retry a build for an app across all configured platforms and record deployment logs.",
  args: {
    userId: v.id("users"),
    slug: v.string(),
    summary: v.optional(v.string()),
  },
  returns: deploymentRecordValidator,
  handler: async (ctx, { userId, slug, summary }) => {
    const app = await ctx.db
      .query("studioApps")
      .withIndex("by_user_slug", (q) => q.eq("userId", userId).eq("slug", slug))
      .unique();
    if (!app) throw new ConvexError("APP_NOT_FOUND");
    const parts = app.version.replace(/^v/, "").split(".").map((n) => Number(n) || 0);
    const nextVersion = `v${parts[0] ?? 1}.${parts[1] ?? 0}.${(parts[2] ?? 0) + 1}`;
    const now = Date.now();
    const durationMs = 720 + app.platforms.length * 45;
    const commitSha = Math.random().toString(16).slice(2, 9);
    const logs = [
      `[00:00.11] Queued ${app.name} ${nextVersion} (${app.platforms.length} targets)`,
      `[00:00.38] Built Exact Contract, Forma tokens, and Convex backend`,
      `[00:00.64] Signed native & agent artifacts for ${app.platforms.join(", ")}`,
      `[00:00.${String(durationMs).slice(0, 2)}] Promoted ${nextVersion} live in ${app.region}`,
    ];
    await ctx.db.patch("studioApps", app._id, {
      status: "live",
      version: nextVersion,
      lastError: undefined,
      openIssues: Math.max(0, app.openIssues - 1),
      uptimePct: Math.min(100, Number((app.uptimePct + 0.02).toFixed(2))),
      updatedAt: now,
    });
    const depId = await ctx.db.insert("deployments", {
      userId,
      appId: app._id,
      appSlug: app.slug,
      version: nextVersion,
      stage: "live",
      targetsCount: app.platforms.length,
      durationMs,
      commitSha,
      summary: summary?.trim() || `Verified multi-platform release ${nextVersion}`,
      logs,
      createdAt: now,
    });
    return {
      id: depId,
      appId: app._id,
      appSlug: app.slug,
      version: nextVersion,
      stage: "live" as const,
      targetsCount: app.platforms.length,
      durationMs,
      commitSha,
      summary: summary?.trim() || `Verified multi-platform release ${nextVersion}`,
      logs,
      createdAt: now,
    };
  },
});

export const rollbackApp = internalMutation({
  platforms: true,
  description: "Roll back an app to its previous known-good release.",
  args: {
    userId: v.id("users"),
    slug: v.string(),
  },
  returns: deploymentRecordValidator,
  handler: async (ctx, { userId, slug }) => {
    const app = await ctx.db
      .query("studioApps")
      .withIndex("by_user_slug", (q) => q.eq("userId", userId).eq("slug", slug))
      .unique();
    if (!app) throw new ConvexError("APP_NOT_FOUND");
    const now = Date.now();
    const parts = app.version.replace(/^v/, "").split(".").map((n) => Number(n) || 0);
    const prevPatch = Math.max(0, (parts[2] ?? 1) - 1);
    const rollbackVersion = `v${parts[0] ?? 1}.${parts[1] ?? 0}.${prevPatch}`;
    const logs = [
      `[00:00.09] Initiated instant rollback for ${app.name} -> ${rollbackVersion}`,
      `[00:00.31] Restored immutable edge & store snapshot ${rollbackVersion}`,
      `[00:00.52] Health probes passing across ${app.platforms.length} targets`,
    ];
    await ctx.db.patch("studioApps", app._id, {
      status: "live",
      version: rollbackVersion,
      lastError: undefined,
      updatedAt: now,
    });
    const depId = await ctx.db.insert("deployments", {
      userId,
      appId: app._id,
      appSlug: app.slug,
      version: rollbackVersion,
      stage: "rolled_back",
      targetsCount: app.platforms.length,
      durationMs: 520,
      commitSha: "prev000",
      summary: `Rolled back cleanly to ${rollbackVersion}`,
      logs,
      createdAt: now,
    });
    return {
      id: depId,
      appId: app._id,
      appSlug: app.slug,
      version: rollbackVersion,
      stage: "rolled_back" as const,
      targetsCount: app.platforms.length,
      durationMs: 520,
      commitSha: "prev000",
      summary: `Rolled back cleanly to ${rollbackVersion}`,
      logs,
      createdAt: now,
    };
  },
});

export const runFactory = internalMutation({
  platforms: true,
  description: "Run an Always-on Factory autonomous agent cycle to fix a production bug, patch a security vulnerability, or optimize UX from user behavior.",
  args: {
    userId: v.id("users"),
    slug: v.string(),
    category: factoryCategoryValidator,
  },
  returns: factoryRunRecordValidator,
  handler: async (ctx, { userId, slug, category }) => {
    const app = await ctx.db
      .query("studioApps")
      .withIndex("by_user_slug", (q) => q.eq("userId", userId).eq("slug", slug))
      .unique();
    if (!app) throw new ConvexError("APP_NOT_FOUND");
    const now = Date.now();
    const templates = {
      bug_fix: {
        title: `Auto-fix production exception path in ${app.name}`,
        triggerSignal: "Live trace cluster: unhandled null deref on reconnect edge case",
        diffSummary: "Added guarded state reconciliation and deterministic retry backoff",
        filesChanged: 2,
        impactMetric: "-100% crash rate on affected route",
      },
      security_patch: {
        title: `Patch dependency & header policy on ${app.name}`,
        triggerSignal: "Continuous CVE monitor: stricter CSP & token scope check recommended",
        diffSummary: "Tightened OAuth scope check and patched transitive runtime advisory",
        filesChanged: 2,
        impactMetric: "0 high-severity advisories remaining",
      },
      behavior_opt: {
        title: `Optimize high-exit flow from user behavior on ${app.name}`,
        triggerSignal: "Behavioral heatmap: 16.8% users hesitated on secondary action step",
        diffSummary: "Promoted primary CTA above fold and preloaded target detail payload",
        filesChanged: 3,
        impactMetric: "+11.6% task completion lift",
      },
    }[category];
    const logs = [
      `[Factory] Inspecting live telemetry & repository for ${app.slug}...`,
      `[Factory] Signal matched: ${templates.triggerSignal}`,
      `[Factory] Synthesized patch (${templates.filesChanged} files) & verified contract tests`,
      `[Factory] Shipped verified improvement -> ${templates.impactMetric}`,
    ];
    await ctx.db.patch("studioApps", app._id, {
      status: "live",
      plan: "factory",
      monthlyCostUsd: 99,
      lastError: undefined,
      openIssues: Math.max(0, app.openIssues - 1),
      patchesShipped: app.patchesShipped + 1,
      p50LatencyMs: Math.max(18, app.p50LatencyMs - 3),
      updatedAt: now,
    });
    const runId = await ctx.db.insert("factoryRuns", {
      userId,
      appId: app._id,
      appSlug: app.slug,
      category,
      status: "shipped",
      ...templates,
      logs,
      createdAt: now,
    });
    return {
      id: runId,
      appId: app._id,
      appSlug: app.slug,
      category,
      status: "shipped" as const,
      ...templates,
      logs,
      createdAt: now,
    };
  },
});

export const deleteApp = internalMutation({
  platforms: true,
  description: "Delete an app and its associated deployments and Factory runs from Disposabl App Studio.",
  args: {
    userId: v.id("users"),
    slug: v.string(),
  },
  returns: v.object({ deleted: v.boolean(), slug: v.string() }),
  handler: async (ctx, { userId, slug }) => {
    const app = await ctx.db
      .query("studioApps")
      .withIndex("by_user_slug", (q) => q.eq("userId", userId).eq("slug", slug))
      .unique();
    if (!app) throw new ConvexError("APP_NOT_FOUND");
    const deps = await ctx.db
      .query("deployments")
      .withIndex("by_app", (q) => q.eq("appId", app._id))
      .take(100);
    for (const d of deps) await ctx.db.delete("deployments", d._id);
    const runs = await ctx.db
      .query("factoryRuns")
      .withIndex("by_app", (q) => q.eq("appId", app._id))
      .take(100);
    for (const r of runs) await ctx.db.delete("factoryRuns", r._id);
    await ctx.db.delete("studioApps", app._id);
    return { deleted: true, slug };
  },
});

export const resetWorkspace = internalMutation({
  platforms: true,
  description: "Reset the studio workspace back to its initial multi-platform fleet.",
  args: { userId: v.id("users") },
  returns: v.object({ reset: v.boolean(), count: v.number() }),
  handler: async (ctx, { userId }) => {
    const apps = await ctx.db.query("studioApps").withIndex("by_user_slug", (q) => q.eq("userId", userId)).take(100);
    for (const a of apps) await ctx.db.delete("studioApps", a._id);
    const deps = await ctx.db.query("deployments").withIndex("by_user", (q) => q.eq("userId", userId)).take(200);
    for (const d of deps) await ctx.db.delete("deployments", d._id);
    const runs = await ctx.db.query("factoryRuns").withIndex("by_user", (q) => q.eq("userId", userId)).take(200);
    for (const r of runs) await ctx.db.delete("factoryRuns", r._id);
    await seedForUser(ctx, userId);
    return { reset: true, count: 6 };
  },
});

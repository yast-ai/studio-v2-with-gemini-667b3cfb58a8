import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const appKindValidator = v.union(
  v.literal("website"),
  v.literal("app"),
  v.literal("agent"),
  v.literal("game"),
);

export const appStatusValidator = v.union(
  v.literal("live"),
  v.literal("queued"),
  v.literal("building"),
  v.literal("deploying"),
  v.literal("healing"),
  v.literal("failed"),
);

export const planValidator = v.union(
  v.literal("lite"),
  v.literal("factory"),
);

export const deploymentStageValidator = v.union(
  v.literal("queued"),
  v.literal("building"),
  v.literal("deploying"),
  v.literal("live"),
  v.literal("failed"),
  v.literal("rolled_back"),
);

export const factoryCategoryValidator = v.union(
  v.literal("bug_fix"),
  v.literal("security_patch"),
  v.literal("behavior_opt"),
);

export const factoryStatusValidator = v.union(
  v.literal("queued"),
  v.literal("analyzing"),
  v.literal("patching"),
  v.literal("verifying"),
  v.literal("shipped"),
  v.literal("failed"),
);

export default defineSchema({
  users: defineTable({ name: v.optional(v.string()) }),

  studioApps: defineTable({
    userId: v.id("users"),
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
    lastError: v.optional(v.string()),
    updatedAt: v.number(),
  })
    .index("by_user_slug", ["userId", "slug"]),

  deployments: defineTable({
    userId: v.id("users"),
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
  })
    .index("by_user", ["userId"])
    .index("by_app", ["appId"]),

  factoryRuns: defineTable({
    userId: v.id("users"),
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
  })
    .index("by_user", ["userId"])
    .index("by_app", ["appId"]),
});

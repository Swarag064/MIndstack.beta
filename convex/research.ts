import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { userId: v.string() },
  returns: v.array(v.object({
    _id: v.id("research_sources"),
    _creationTime: v.number(),
    userId: v.string(),
    title: v.string(),
    url: v.optional(v.string()),
    fileId: v.optional(v.id("_storage")),
    summary: v.optional(v.string()),
    type: v.union(v.literal("pdf"), v.literal("url"), v.literal("youtube")),
  })),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("research_sources")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

export const create = mutation({
  args: {
    userId: v.string(),
    title: v.string(),
    url: v.optional(v.string()),
    fileId: v.optional(v.id("_storage")),
    type: v.union(v.literal("pdf"), v.literal("url"), v.literal("youtube")),
  },
  returns: v.id("research_sources"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("research_sources", args);
  },
});

export const generateUploadUrl = mutation({
  args: {},
  returns: v.string(),
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const updateSummary = mutation({
  args: { id: v.id("research_sources"), summary: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { summary: args.summary });
    return null;
  },
});

export const getFileUrl = query({
  args: { storageId: v.id("_storage") },
  returns: v.union(v.null(), v.string()),
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});

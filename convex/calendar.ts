import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { userId: v.string() },
  returns: v.array(v.object({
    _id: v.id("calendar_events"),
    _creationTime: v.number(),
    userId: v.string(),
    title: v.string(),
    start: v.number(),
    end: v.number(),
    type: v.string(),
  })),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("calendar_events")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

export const create = mutation({
  args: {
    userId: v.string(),
    title: v.string(),
    start: v.number(),
    end: v.number(),
    type: v.string(),
  },
  returns: v.id("calendar_events"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("calendar_events", args);
  },
});

import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { userId: v.string() },
  returns: v.array(v.object({
    _id: v.id("notes"),
    _creationTime: v.number(),
    title: v.string(),
    content: v.string(),
    tags: v.array(v.string()),
    userId: v.string(),
  })),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("notes")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .collect();
  },
});

export const get = query({
  args: { id: v.id("notes") },
  returns: v.union(v.null(), v.object({
    _id: v.id("notes"),
    _creationTime: v.number(),
    title: v.string(),
    content: v.string(),
    tags: v.array(v.string()),
    userId: v.string(),
  })),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    userId: v.string(),
    title: v.string(),
    content: v.string(),
    tags: v.array(v.string()),
  },
  returns: v.id("notes"),
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("notes", {
      userId: args.userId,
      title: args.title,
      content: args.content,
      tags: args.tags,
    });
    return id;
  },
});

export const update = mutation({
  args: {
    id: v.id("notes"),
    title: v.optional(v.string()),
    content: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const { id, ...fields } = args;
    await ctx.db.patch(id, fields);
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("notes") },
  returns: v.null(),
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
    return null;
  },
});

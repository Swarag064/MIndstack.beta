import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { userId: v.string() },
  returns: v.array(v.object({
    _id: v.id("quizzes"),
    _creationTime: v.number(),
    userId: v.string(),
    title: v.string(),
    questions: v.array(v.object({
      question: v.string(),
      options: v.array(v.string()),
      answer: v.string(),
      explanation: v.string(),
    })),
  })),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("quizzes")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .collect();
  },
});

export const get = query({
  args: { id: v.id("quizzes") },
  returns: v.union(v.null(), v.object({
    _id: v.id("quizzes"),
    _creationTime: v.number(),
    userId: v.string(),
    title: v.string(),
    questions: v.array(v.object({
      question: v.string(),
      options: v.array(v.string()),
      answer: v.string(),
      explanation: v.string(),
    })),
  })),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    userId: v.string(),
    title: v.string(),
    questions: v.array(v.object({
      question: v.string(),
      options: v.array(v.string()),
      answer: v.string(),
      explanation: v.string(),
    })),
  },
  returns: v.id("quizzes"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("quizzes", args);
  },
});

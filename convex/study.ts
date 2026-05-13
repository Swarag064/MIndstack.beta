import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const listFlashcards = query({
  args: { userId: v.string() },
  returns: v.array(v.object({
    _id: v.id("flashcards"),
    _creationTime: v.number(),
    userId: v.string(),
    noteId: v.optional(v.id("notes")),
    front: v.string(),
    back: v.string(),
    mastery: v.number(),
    nextReview: v.number(),
  })),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("flashcards")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

export const createFlashcard = mutation({
  args: {
    userId: v.string(),
    noteId: v.optional(v.id("notes")),
    front: v.string(),
    back: v.string(),
  },
  returns: v.id("flashcards"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("flashcards", {
      ...args,
      mastery: 0,
      nextReview: Date.now(),
    });
  },
});

export const updateFlashcardMastery = mutation({
  args: {
    id: v.id("flashcards"),
    mastery: v.number(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const card = await ctx.db.get(args.id);
    if (!card) return null;
    
    // Simple spaced repetition: higher mastery = longer delay
    const delay = args.mastery * 86400000 * 7; // up to 7 days
    await ctx.db.patch(args.id, {
      mastery: args.mastery,
      nextReview: Date.now() + delay,
    });
    return null;
  },
});

import { query } from "./_generated/server";
import { v } from "convex/values";

export const getStats = query({
  args: { userId: v.string() },
  returns: v.object({
    tasksDue: v.number(),
    studyStreak: v.number(),
    notesAdded: v.number(),
    briefing: v.string(),
  }),
  handler: async (ctx, args) => {
    const tasks = await ctx.db
      .query("tasks")
      .withIndex("by_userId_status", (q) => 
        q.eq("userId", args.userId).eq("status", "todo")
      )
      .collect();

    const recentNotes = await ctx.db
      .query("notes")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .take(10);

    return {
      tasksDue: tasks.length,
      studyStreak: 12,
      notesAdded: recentNotes.length,
      briefing: "Welcome back! Based on your recent research paper 'Attention Is All You Need', I've updated your flashcards and study plan. You have a midterm in 3 days—I suggest focusing on the 'Backpropagation' concepts we identified as weak areas.",
    };
  },
});

export const getRecentActivity = query({
  args: { userId: v.string() },
  returns: v.array(v.object({
    id: v.string(),
    type: v.string(),
    title: v.string(),
    time: v.number(),
  })),
  handler: async (ctx, args) => {
    const notes = await ctx.db
      .query("notes")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .take(5);

    return notes.map((n: { _id: string, title: string, _creationTime: number }) => ({
      id: n._id,
      type: "note",
      title: n.title,
      time: n._creationTime,
    }));
  },
});

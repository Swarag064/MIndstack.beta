import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const seed = mutation({
  args: {},
  returns: v.null(),
  handler: async (ctx) => {
    const userId = "guest";

    // Notes
    const noteId = await ctx.db.insert("notes", {
      userId,
      title: "Introduction to Neural Networks",
      content: "<p>Neural networks are a series of algorithms that endeavor to recognize underlying relationships in a set of data through a process that mimics the way the human brain operates.</p>",
      tags: ["AI", "Machine Learning"],
    });

    await ctx.db.insert("notes", {
      userId,
      title: "Calculus for Deep Learning",
      content: "<p>Understanding partial derivatives and the chain rule is essential for backpropagation.</p>",
      tags: ["Math", "Calculus"],
    });

    // Tasks
    await ctx.db.insert("tasks", {
      userId,
      text: "Finish Backpropagation chapter",
      status: "todo",
      priority: "high",
      dueDate: Date.now() + 86400000 * 3,
    });

    await ctx.db.insert("tasks", {
      userId,
      text: "Submit Machine Learning assignment",
      status: "in_progress",
      priority: "medium",
      dueDate: Date.now() + 86400000 * 1,
    });

    // Calendar
    await ctx.db.insert("calendar_events", {
      userId,
      title: "Deep Learning Study Session",
      start: Date.now(),
      end: Date.now() + 3600000,
      type: "session",
    });

    await ctx.db.insert("calendar_events", {
      userId,
      title: "Machine Learning Midterm",
      start: Date.now() + 86400000 * 3,
      end: Date.now() + 86400000 * 3 + 7200000,
      type: "exam",
    });

    // Research
    await ctx.db.insert("research_sources", {
      userId,
      title: "Attention Is All You Need",
      type: "pdf",
      summary: "This paper proposes the Transformer architecture, which relies entirely on attention mechanisms to draw global dependencies between input and output.",
    });

    // Knowledge
    const c1 = await ctx.db.insert("knowledge_concepts", {
      userId,
      name: "Neural Networks",
      mastery: 0.8,
    });
    const c2 = await ctx.db.insert("knowledge_concepts", {
      userId,
      name: "Backpropagation",
      mastery: 0.6,
    });
    const c3 = await ctx.db.insert("knowledge_concepts", {
      userId,
      name: "Calculus",
      mastery: 0.9,
    });

    await ctx.db.insert("concept_links", {
      userId,
      sourceId: c1,
      targetId: c2,
    });
    await ctx.db.insert("concept_links", {
      userId,
      sourceId: c2,
      targetId: c3,
    });

    return null;
  },
});

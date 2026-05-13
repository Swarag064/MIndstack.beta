import { query } from "./_generated/server";
import { v } from "convex/values";

export const getGraphData = query({
  args: { userId: v.string() },
  returns: v.object({
    nodes: v.array(v.object({
      id: v.string(),
      name: v.string(),
      mastery: v.number(),
    })),
    links: v.array(v.object({
      source: v.string(),
      target: v.string(),
    })),
  }),
  handler: async (ctx, args) => {
    const concepts = await ctx.db
      .query("knowledge_concepts")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .collect();

    const links = await ctx.db
      .query("concept_links")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .collect();

    // If empty, return some mock data for visualization
    if (concepts.length === 0) {
      return {
        nodes: [
          { id: "1", name: "Neural Networks", mastery: 0.8 },
          { id: "2", name: "Backpropagation", mastery: 0.6 },
          { id: "3", name: "Calculus", mastery: 0.9 },
          { id: "4", name: "Linear Algebra", mastery: 0.85 },
          { id: "5", name: "Activation Functions", mastery: 0.4 },
        ],
        links: [
          { source: "1", target: "2" },
          { source: "2", target: "3" },
          { source: "3", target: "4" },
          { source: "1", target: "5" },
        ]
      }
    }

    return {
      nodes: concepts.map(c => ({ id: c._id, name: c.name, mastery: c.mastery })),
      links: links.map(l => ({ source: l.sourceId, target: l.targetId })),
    };
  },
});

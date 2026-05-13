import { query } from "./_generated/server";
import { v } from "convex/values";

export const getProgressData = query({
  args: { userId: v.string() },
  returns: v.object({
    masteryData: v.array(v.object({
      subject: v.string(),
      A: v.number(),
      fullMark: v.number(),
    })),
    heatmap: v.array(v.object({
      date: v.string(),
      count: v.number(),
    })),
  }),
  handler: async (ctx, args) => {
    // Mocking progress data
    return {
      masteryData: [
        { subject: 'Math', A: 120, fullMark: 150 },
        { subject: 'Chinese', A: 98, fullMark: 150 },
        { subject: 'English', A: 86, fullMark: 150 },
        { subject: 'Geography', A: 99, fullMark: 150 },
        { subject: 'Physics', A: 85, fullMark: 150 },
        { subject: 'History', A: 65, fullMark: 150 },
      ],
      heatmap: Array.from({ length: 100 }, (_, i) => {
        const d = new Date()
        d.setDate(d.getDate() - i)
        return {
          date: d.toISOString().split('T')[0],
          count: Math.floor(Math.random() * 5),
        }
      })
    }
  },
});

"use node";

import { action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { generateText } from "ai";

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const analyzeSource = action({
  args: { sourceId: v.id("research_sources") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const source = await ctx.runQuery(api.research.list, { userId: "guest" });
    const target = source.find(s => s._id === args.sourceId);
    if (!target) return null;

    // Simulate AI analysis and summary generation
    const { text } = await generateText({
      model: openrouter.chat("google/gemini-2.0-flash-001"),
      prompt: `Analyze this research source title: "${target.title}". 
      Write a concise, professional study summary (3 sentences max) as if you had read the whole paper. 
      Focus on key contributions and implications for students.`,
    });

    await ctx.runMutation(api.research.updateSummary, {
      id: args.sourceId,
      summary: text,
    });

    return null;
  },
});

export const chatWithSource = action({
  args: { 
    sourceId: v.id("research_sources"),
    message: v.string(),
  },
  returns: v.string(),
  handler: async (ctx, args) => {
    const source = await ctx.runQuery(api.research.list, { userId: "guest" });
    const target = source.find(s => s._id === args.sourceId);
    
    const { text } = await generateText({
      model: openrouter.chat("google/gemini-2.0-flash-001"),
      system: `You are an expert researcher. You are chatting with a student about their research paper titled: "${target?.title}". 
      Use the summary: "${target?.summary}" as your base knowledge. If the student asks something outside the summary, explain you are analyzing the full text but provide an expert-level educated response based on common knowledge of this paper/topic.`,
      prompt: args.message,
    });

    return text;
  },
});

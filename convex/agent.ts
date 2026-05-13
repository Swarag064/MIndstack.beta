"use node";

import { Agent, createTool } from "@convex-dev/agent";
import { components, api } from "./_generated/api";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { z } from "zod";

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const studyAgent = new Agent(components.agent, {
  name: "StudyBrain AI",
  instructions: `You are an AI study assistant for a student's workspace. 
  You have access to the student's notes and research papers.
  Always try to answer using the student's own content first.
  If a student asks to explain something, look up their notes or research papers.
  Be concise and helpful.`,
  languageModel: openrouter.chat("google/gemini-2.0-flash-001"),
  maxSteps: 5,
  tools: {
    searchNotes: createTool({
      description: "Search the user's notes for a specific topic or keyword.",
      args: z.object({ query: z.string() }),
      handler: async (ctx, args): Promise<string> => {
        const notes = await ctx.runQuery(api.notes.list, { userId: "guest" });
        const filtered = notes.filter((n: any) => 
          n.title.toLowerCase().includes(args.query.toLowerCase()) || 
          n.content.toLowerCase().includes(args.query.toLowerCase())
        );
        return JSON.stringify(filtered.map((n: any) => ({ title: n.title, content: n.content.replace(/<[^>]*>/g, '') })));
      },
    }),
    readResearch: createTool({
      description: "Read the summaries of the user's research papers.",
      args: z.object({ query: z.string().optional() }),
      handler: async (ctx, args): Promise<string> => {
        const sources = await ctx.runQuery(api.research.list, { userId: "guest" });
        return JSON.stringify(sources.map((s: any) => ({ title: s.title, summary: s.summary })));
      },
    }),
    updateStudyPlan: createTool({
      description: "Update the user's study plan/calendar based on their goals and current progress.",
      args: z.object({ 
        events: z.array(z.object({
          title: z.string(),
          start: z.number(),
          end: z.number(),
          type: z.string(),
        }))
      }),
      handler: async (ctx, args): Promise<string> => {
        for (const event of args.events) {
          await ctx.runMutation(api.calendar.create, { ...event, userId: "guest" });
        }
        return "Study plan updated with " + args.events.length + " new events.";
      },
    }),
    createFlashcards: createTool({
      description: "Create flashcards for the user.",
      args: z.object({
        cards: z.array(z.object({
          front: z.string(),
          back: z.string(),
        }))
      }),
      handler: async (ctx, args): Promise<string> => {
        for (const card of args.cards) {
          await ctx.runMutation(api.study.createFlashcard, {
            userId: "guest",
            front: card.front,
            back: card.back,
          });
        }
        return "Created " + args.cards.length + " flashcards.";
      },
    }),
    generateQuiz: createTool({
      description: "Generate a multiple-choice quiz for the user based on their materials.",
      args: z.object({
        title: z.string(),
        questions: z.array(z.object({
          question: z.string(),
          options: z.array(z.string()),
          answer: z.string(),
          explanation: z.string(),
        }))
      }),
      handler: async (ctx, args): Promise<string> => {
        const id = await ctx.runMutation(api.quizzes.create, {
          userId: "guest",
          title: args.title,
          questions: args.questions,
        });
        return "Quiz '" + args.title + "' generated successfully. ID: " + id;
      },
    }),
  },
});

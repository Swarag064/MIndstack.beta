import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    tokenIdentifier: v.string(), // for auth
  }).index("by_token", ["tokenIdentifier"]),

  notes: defineTable({
    userId: v.string(),
    title: v.string(),
    content: v.string(),
    tags: v.array(v.string()),
  }).index("by_userId", ["userId"]),

  tasks: defineTable({
    userId: v.string(),
    text: v.string(),
    status: v.union(v.literal("todo"), v.literal("in_progress"), v.literal("done")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    dueDate: v.optional(v.number()),
  }).index("by_userId_status", ["userId", "status"]),

  calendar_events: defineTable({
    userId: v.string(),
    title: v.string(),
    start: v.number(),
    end: v.number(),
    type: v.string(), // exam, session, etc.
  }).index("by_userId", ["userId"]),

  progress_snapshots: defineTable({
    userId: v.string(),
    date: v.string(), // YYYY-MM-DD
    studyHours: v.number(),
    notesAdded: v.number(),
    tasksCompleted: v.number(),
  }).index("by_userId_date", ["userId", "date"]),

  research_sources: defineTable({
    userId: v.string(),
    title: v.string(),
    url: v.optional(v.string()),
    fileId: v.optional(v.id("_storage")),
    summary: v.optional(v.string()),
    type: v.union(v.literal("pdf"), v.literal("url"), v.literal("youtube")),
  }).index("by_userId", ["userId"]),

  knowledge_concepts: defineTable({
    userId: v.string(),
    name: v.string(),
    description: v.optional(v.string()),
    mastery: v.number(), // 0 to 1
  }).index("by_userId", ["userId"]),

  concept_links: defineTable({
    userId: v.string(),
    sourceId: v.id("knowledge_concepts"),
    targetId: v.id("knowledge_concepts"),
  }).index("by_userId", ["userId"]),

  flashcards: defineTable({
    userId: v.string(),
    noteId: v.optional(v.id("notes")),
    front: v.string(),
    back: v.string(),
    mastery: v.number(), // 0 to 1
    nextReview: v.number(), // timestamp
  }).index("by_userId", ["userId"]),

  quizzes: defineTable({
    userId: v.string(),
    title: v.string(),
    questions: v.array(v.object({
      question: v.string(),
      options: v.array(v.string()),
      answer: v.string(),
      explanation: v.string(),
    })),
  }).index("by_userId", ["userId"]),
});

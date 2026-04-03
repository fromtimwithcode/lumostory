import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  stories: defineTable({
    title: v.string(),
    description: v.string(),
    coverImage: v.optional(v.string()),
    ageRange: v.string(),
    category: v.string(),
    isFeatured: v.boolean(),
  }),
});

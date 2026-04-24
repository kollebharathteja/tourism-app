import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    password: v.string(),
    role: v.string(),
  }),

  places: defineTable({
    name: v.string(),
    description: v.string(),

    // Optional because old data does not have imageUrl
    imageUrl: v.optional(v.string()),

    // Optional image storage id
    imageStorageId: v.optional(v.string()),
  }),
});
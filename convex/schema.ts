import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({

  /**
   * 👤 Users Table
   */
  users: defineTable({
    name: v.string(),
    email: v.string(),
    role: v.union(v.literal("admin"), v.literal("user")), // strict roles
    createdAt: v.number(),
  })
    .index("by_email", ["email"]),


  /**
   * 📍 Places Table
   */
  places: defineTable({
    name: v.string(),
    description: v.string(),

    // 🖼️ Image URL
    image: v.optional(v.string()),

    // 🗺️ Location (for maps later)
    location: v.optional(
      v.object({
        lat: v.number(),
        lng: v.number(),
      })
    ),

    // 📂 Category (for filtering later)
    category: v.optional(v.string()),

    // ⭐ Rating (future feature)
    rating: v.optional(v.number()),

    // 🕒 Timestamp
    createdAt: v.number(),
  })
    .index("by_name", ["name"])
    .index("by_category", ["category"]),

});
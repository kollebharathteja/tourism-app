import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * 🔐 Check if current user is admin
 */
async function requireAdmin(ctx: any) {
  const identity = await ctx.auth.getUserIdentity();

  if (!identity) {
    throw new Error("Not logged in");
  }

  const user = await ctx.db
    .query("users")
    .filter((q: any) => q.eq(q.field("email"), identity.email))
    .first();

  if (!user || user.role !== "admin") {
    throw new Error("Access denied");
  }
}

/**
 * ➕ Add Place (Admin Only)
 */
export const addPlace = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    await ctx.db.insert("places", {
      name: args.name,
      description: args.description,
      image: args.image || "",
      createdAt: Date.now(),
    });
  },
});

/**
 * 📋 Get All Places (Public)
 */
export const getPlaces = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("places").order("desc").collect();
  },
});

/**
 * ❌ Delete Place (Admin Only)
 */
export const deletePlace = mutation({
  args: {
    id: v.id("places"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    await ctx.db.delete(args.id);
  },
});

/**
 * ✏️ Update Place (Admin Only)
 */
export const updatePlace = mutation({
  args: {
    id: v.id("places"),
    name: v.string(),
    description: v.string(),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    await ctx.db.patch(args.id, {
      name: args.name,
      description: args.description,
      image: args.image || "",
    });
  },
});
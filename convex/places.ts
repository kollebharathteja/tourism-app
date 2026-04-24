import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Generate upload URL
export const generateUploadUrl = mutation(async (ctx) => {
  return await ctx.storage.generateUploadUrl();
});

// Add place
export const addPlace = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    storageId: v.id("_storage"),
  },

  handler: async (ctx, args) => {

    // Get image URL from storage
    const imageUrl = await ctx.storage.getUrl(args.storageId);

    // Save in database
    return await ctx.db.insert("places", {
      name: args.name,
      description: args.description,
      imageStorageId: args.storageId,
      imageUrl: imageUrl || "",
    });
  },
});

// Get all places
export const getPlaces = query({
  args: {},

  handler: async (ctx) => {
    return await ctx.db.query("places").collect();
  },
});
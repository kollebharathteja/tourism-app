import { mutation } from "./_generated/server";
import { v } from "convex/values";

// 🔐 Login User
export const loginUser = mutation({
  args: {
    email: v.string(),
    password: v.string(),
  },

  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("email"), args.email))
      .first();

    // Check if user exists
    if (!user) {
      throw new Error("User not found");
    }

    // Check password
    if (user.password !== args.password) {
      throw new Error("Invalid password");
    }

    // Return user data
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  },
});

// 👤 Create User
export const createUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    password: v.string(),
    role: v.string(),
  },

  handler: async (ctx, args) => {
    // Check if email already exists
    const existingUser = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("email"), args.email))
      .first();

    if (existingUser) {
      throw new Error("Email already exists");
    }

    // Insert new user
    const userId = await ctx.db.insert("users", {
      name: args.name,
      email: args.email,
      password: args.password,
      role: args.role,
    });

    return {
      message: "User created successfully",
      userId,
    };
  },
});
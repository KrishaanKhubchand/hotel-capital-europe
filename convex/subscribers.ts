import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Create a new subscriber with just their email.
 * Sets status to "pending_profile" for the two-step signup flow.
 */
export const createSubscriber = mutation({
  args: {
    email: v.string(),
    source: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if subscriber already exists
    const existing = await ctx.db
      .query("subscribers")
      .withIndex("by_email", (q) => q.eq("email", args.email.toLowerCase()))
      .first();

    if (existing) {
      // Return existing subscriber ID so we can redirect to profile completion
      return { id: existing._id, isExisting: true, status: existing.status };
    }

    // Create new subscriber
    const id = await ctx.db.insert("subscribers", {
      email: args.email.toLowerCase(),
      source: args.source ?? "homepage",
      status: "pending_profile",
      subscribedAt: Date.now(),
    });

    return { id, isExisting: false, status: "pending_profile" };
  },
});

/**
 * Complete a subscriber's profile with additional details.
 * Updates status to "active".
 */
export const completeProfile = mutation({
  args: {
    email: v.string(),
    name: v.optional(v.string()),
    company: v.optional(v.string()),
    role: v.optional(v.string()),
    interests: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const subscriber = await ctx.db
      .query("subscribers")
      .withIndex("by_email", (q) => q.eq("email", args.email.toLowerCase()))
      .first();

    if (!subscriber) {
      throw new Error("Subscriber not found");
    }

    await ctx.db.patch(subscriber._id, {
      name: args.name,
      company: args.company,
      role: args.role,
      interests: args.interests,
      status: "active",
      profileCompletedAt: Date.now(),
    });

    return { success: true };
  },
});

/**
 * Skip profile completion - just mark as active.
 */
export const skipProfile = mutation({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    const subscriber = await ctx.db
      .query("subscribers")
      .withIndex("by_email", (q) => q.eq("email", args.email.toLowerCase()))
      .first();

    if (!subscriber) {
      throw new Error("Subscriber not found");
    }

    await ctx.db.patch(subscriber._id, {
      status: "active",
    });

    return { success: true };
  },
});

/**
 * Get subscriber by email.
 */
export const getByEmail = query({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("subscribers")
      .withIndex("by_email", (q) => q.eq("email", args.email.toLowerCase()))
      .first();
  },
});

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  subscribers: defineTable({
    email: v.string(),
    name: v.optional(v.string()),
    company: v.optional(v.string()),
    role: v.optional(v.string()),
    interests: v.optional(v.array(v.string())),
    source: v.string(),
    status: v.string(), // "pending_profile" | "active" | "unsubscribed"
    subscribedAt: v.number(),
    profileCompletedAt: v.optional(v.number()),
  }).index("by_email", ["email"]),
});

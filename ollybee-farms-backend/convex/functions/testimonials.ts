import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

// Submit a testimonial (public)
export const submit = mutation({
  args: {
    name: v.string(),
    rating: v.number(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("testimonials", {
      ...args,
      approved: false,
      created_at: Date.now(),
    });
  },
});

// List approved testimonials (frontend)
export const listApproved = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("testimonials")
      .filter((q) => q.eq(q.field("approved"), true))
      .order("desc")
      .collect();
  },
});

// List all testimonials (admin)
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("testimonials")
      .order("desc")
      .collect();
  },
});

// Approve / reject
export const setApproved = mutation({
  args: { id: v.id("testimonials"), approved: v.boolean() },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { approved: args.approved });
  },
});

// Delete
export const remove = mutation({
  args: { id: v.id("testimonials") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

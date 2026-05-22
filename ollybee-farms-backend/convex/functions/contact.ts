import { mutation, query } from "../_generated/server";
import { v } from "convex/values";

export const submit = mutation({
  args: { name: v.string(), email: v.string(), phone: v.optional(v.string()), subject: v.string(), message: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db.insert("contact_submissions", { ...args, created_at: Date.now(), read: false });
  },
});

export const listAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("contact_submissions").order("desc").collect();
  },
});

export const markRead = mutation({
  args: { id: v.id("contact_submissions") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { read: true });
  },
});



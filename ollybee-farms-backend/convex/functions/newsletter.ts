import { mutation, query } from "../_generated/server";
import { v } from "convex/values";

// Subscribe to newsletter
export const subscribe = mutation({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("newsletter")
      .filter((q) => q.eq(q.field("email"), args.email))
      .first();

    if (existing) {
      if (!existing.active) {
        await ctx.db.patch(existing._id, { active: true });
        return { status: "reactivated", message: "Subscription reactivated!" };
      }
      return { status: "exists", message: "Already subscribed!" };
    }

    await ctx.db.insert("newsletter", {
      email: args.email,
      created_at: Date.now(),
      active: true,
    });

    return { status: "success", message: "Successfully subscribed!" };
  },
});

// List all subscribers (admin)
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("newsletter").collect();
  },
});


import { mutation, query } from "../_generated/server";
import { v } from "convex/values";

// Submit a feed order
export const submit = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    farm_location: v.string(),
    feed_brand: v.string(),
    quantity: v.string(),
    message: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const order = {
      ...args,
      status: "pending",
      created_at: Date.now(),
    };
    return await ctx.db.insert("feed_orders", order);
  },
});

// List all feed orders (admin)
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("feed_orders").order("desc").collect();
  },
});

// Update order status (admin)
export const updateStatus = mutation({
  args: {
    id: v.id("feed_orders"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
  },
});

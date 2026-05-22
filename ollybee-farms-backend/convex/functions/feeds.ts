import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

// List all feeds
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("feeds")
      .order("asc")
      .collect();
  },
});

// List only active feeds
export const listActive = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("feeds")
      .filter((q) => q.eq(q.field("active"), true))
      .order("asc")
      .collect();
  },
});

// List feeds by brand
export const listByBrand = query({
  args: { brand: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (args.brand) {
      return await ctx.db.query("feeds")
        .filter((q) => q.and(
          q.eq(q.field("active"), true),
          q.eq(q.field("brand"), args.brand)
        ))
        .order("asc")
        .collect();
    }
    return await ctx.db.query("feeds")
      .filter((q) => q.eq(q.field("active"), true))
      .order("asc")
      .collect();
  },
});

// Get distinct brands
export const listBrands = query({
  args: {},
  handler: async (ctx) => {
    const feeds = await ctx.db.query("feeds")
      .filter((q) => q.eq(q.field("active"), true))
      .collect();
    const brands = [...new Set(feeds.map(f => f.brand).filter(Boolean))];
    return brands.sort();
  },
});

// Create a feed product (admin)
export const create = mutation({
  args: {
    name: v.string(),
    slug: v.string(),
    brand: v.string(),
    description: v.string(),
        price:       v.optional(v.number()),
    priceLabel:  v.string(),
    logo_url:    v.optional(v.string()),
    features:    v.array(v.string()),
    pellet_size: v.optional(v.string()),
    badge:       v.optional(v.string()),
    active:      v.boolean(),
    sortOrder:   v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("feeds", {
      ...args,
      created_at: Date.now(),
    });
  },
});

// Update a feed product
export const patch = mutation({
  args: {
    id: v.id("feeds"),
    name: v.optional(v.string()),
    slug: v.optional(v.string()),
    brand: v.optional(v.string()),
    description: v.optional(v.string()),
    price: v.optional(v.number()),
    priceLabel: v.optional(v.string()),
    logo_url: v.optional(v.string()),
    features: v.optional(v.array(v.string())),
    pellet_size: v.optional(v.string()),
    badge: v.optional(v.string()),
    active: v.optional(v.boolean()),
    sortOrder: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

// Delete a feed product
export const remove = mutation({
  args: { id: v.id("feeds") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

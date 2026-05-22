import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

// List all products
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("products")
      .order("asc")
      .collect();
  },
});

// List products by section (fingerlings or feeds)
export const listBySection = query({
  args: { section: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db.query("products")
      .filter((q) => q.and(
        q.eq(q.field("active"), true),
        q.eq(q.field("section"), args.section)
      ))
      .order("asc")
      .collect();
  },
});

// List only visible/active products
export const listActive = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("products")
      .filter((q) => q.eq(q.field("active"), true))
      .order("asc")
      .collect();
  },
});

// Get a single product by slug
export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db.query("products")
      .filter((q) => q.eq(q.field("slug"), args.slug))
      .first();
  },
});

// Create a product (admin)
export const create = mutation({
  args: {
    name: v.string(),
    slug: v.string(),
        section:     v.optional(v.string()),
    category: v.string(),
    description: v.string(),
    price: v.number(),
    priceLabel: v.string(),
    image_url: v.optional(v.string()),
    features: v.array(v.string()),
    badge: v.optional(v.string()),
    active: v.boolean(),
    sortOrder: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("products", {
      ...args,
      created_at: Date.now(),
    });
  },
});

// Update a product
export const patch = mutation({
  args: {
    id: v.id("products"),
    name: v.optional(v.string()),
    slug: v.optional(v.string()),
    section: v.optional(v.string()),
    category: v.optional(v.string()),
    description: v.optional(v.string()),
    price: v.optional(v.number()),
    priceLabel: v.optional(v.string()),
    image_url: v.optional(v.string()),
    features: v.optional(v.array(v.string())),
    badge: v.optional(v.string()),
    active: v.optional(v.boolean()),
    sortOrder: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

// Delete a product
export const remove = mutation({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

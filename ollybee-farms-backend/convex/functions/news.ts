import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

// List all published news posts
export const listPublished = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("news_posts")
      .filter((q) => q.eq(q.field("published"), true))
      .order("desc")
      .collect();
  },
});

// Get a single news post by slug
export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("news_posts")
      .filter((q) => q.eq(q.field("slug"), args.slug))
      .first();
  },
});

// Create a news post (admin)
export const create = mutation({
  args: {
    title: v.string(),
    slug: v.string(),
    category: v.string(),
    excerpt: v.string(),
    content: v.string(),
    image_url: v.optional(v.string()),
    video_url: v.optional(v.string()),
    author: v.string(),
    published: v.boolean(),
  },
  handler: async (ctx, args) => {
    const post = {
      ...args,
      created_at: Date.now(),
    };
    return await ctx.db.insert("news_posts", post);
  },
});

export const remove = mutation({
  args: { id: v.id("news_posts") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

export const patch = mutation({
  args: {
    id: v.id("news_posts"),
    title: v.optional(v.string()),
    slug: v.optional(v.string()),
    category: v.optional(v.string()),
    excerpt: v.optional(v.string()),
    content: v.optional(v.string()),
    image_url: v.optional(v.string()),
    video_url: v.optional(v.string()),
    author: v.optional(v.string()),
    published: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
    return "ok";
  },
});



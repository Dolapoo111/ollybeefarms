import { mutation, query } from "../_generated/server";
import { v } from "convex/values";

// Generate a URL for uploading an image to Convex storage
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

// Get the public URL for a storage ID
export const getStorageUrl = query({
  args: { storageId: v.string() },
  handler: async (ctx, args) => {
    // Use storage.getUrl to get a proper URL
    const url = await ctx.storage.getUrl(args.storageId);
    return url;
  },
});

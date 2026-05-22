import { mutation, query } from "../_generated/server";
import { v } from "convex/values";

// Track a visitor (once per visitor per day)
export const trackVisit = mutation({
  args: { 
    page: v.string(),
    visitor_id: v.string(),
  },
  handler: async (ctx, args) => {
    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    const now = Date.now();

    // Check if this visitor has been counted today
    const existing = await ctx.db
      .query("page_visits")
      .filter((q) => q.eq(q.field("date"), today))
      .filter((q) => q.eq(q.field("visitor_id"), args.visitor_id))
      .first();

    if (existing) {
      // Already counted today - just update last visit time
      await ctx.db.patch(existing._id, { last_visit: now });
      return { counted: false };
    }

    // New unique visitor today
    await ctx.db.insert("page_visits", {
      page: args.page,
      date: today,
      visitor_id: args.visitor_id,
      count: 1,
      first_visit: now,
      last_visit: now,
    });
    return { counted: true };
  },
});

// Get visitor stats (admin)
export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const allVisits = await ctx.db.query("page_visits").collect();

    const today = new Date().toISOString().split("T")[0];
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split("T")[0];
    const startOfYear = new Date(now.getFullYear(), 0, 1).toISOString().split("T")[0];

    let totalUnique = 0;
    let todayCount = 0;
    let monthCount = 0;
    let yearCount = 0;

    // Count unique visitors by date
    const uniqueByDate = {};
    for (const v of allVisits) {
      if (!uniqueByDate[v.date]) uniqueByDate[v.date] = new Set();
      if (v.visitor_id) uniqueByDate[v.date].add(v.visitor_id);
    }

    for (const [date, visitors] of Object.entries(uniqueByDate)) {
      const count = visitors.size;
      totalUnique += count;
      if (date === today) todayCount += count;
      if (date >= startOfMonth) monthCount += count;
      if (date >= startOfYear) yearCount += count;
    }

    return { 
      total: totalUnique, 
      today: todayCount, 
      month: monthCount, 
      year: yearCount,
      unique_visitors: totalUnique,
    };
  },
});

// List all page visits (admin)
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("page_visits").collect();
  },
});

// Delete all page visits (admin cleanup)
export const clearAll = mutation({
  args: {},
  handler: async (ctx) => {
    const allVisits = await ctx.db.query("page_visits").collect();
    for (const v of allVisits) {
      await ctx.db.delete(v._id);
    }
    return { deleted: allVisits.length };
  },
});

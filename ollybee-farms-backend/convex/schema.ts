import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    news_posts: defineTable({
        title:       v.string(),
        slug:        v.string(),
        category:    v.string(),
        excerpt:     v.string(),
        content:     v.string(),
        image_url:   v.optional(v.string()),
        video_url:   v.optional(v.string()),
        author:      v.string(),
        published:   v.boolean(),
        created_at:  v.number(),
        updated_at:  v.optional(v.number()),
    })
        .index("by_slug", ["slug"])
        .index("by_published", ["published"]),
    admin_users: defineTable({
        email:       v.string(),
        password:    v.string(),
        name:        v.string(),
        created_at:  v.number(),
    }),
    contact_submissions: defineTable({
        name:        v.string(),
        email:       v.string(),
        phone:       v.optional(v.string()),
        subject:     v.string(),
        message:     v.string(),
        created_at:  v.number(),
        read:        v.boolean(),
    }),
    feed_orders: defineTable({
        name:          v.string(),
        email:         v.string(),
        phone:         v.string(),
        farm_location: v.string(),
        feed_brand:    v.string(),
        quantity:      v.string(),
        message:       v.optional(v.string()),
        status:        v.string(),
        created_at:    v.number(),
    }),
    newsletter: defineTable({
        email:       v.string(),
        created_at:  v.number(),
        active:      v.boolean(),
    }),
    page_visits: defineTable({
        page:        v.string(),
        date:        v.string(),
        visitor_id:  v.optional(v.string()),
        count:       v.number(),
        first_visit: v.number(),
        last_visit:  v.number(),
    })
        .index("by_date", ["date"])
        .index("by_page", ["page"]),

    products: defineTable({
        name:        v.string(),
        slug:        v.string(),
        section:     v.optional(v.string()),
        category:    v.string(),
        description: v.string(),
        price:       v.number(),
        priceLabel:  v.string(),
        image_url:   v.optional(v.string()),
        features:    v.array(v.string()),
        badge:       v.optional(v.string()),
        active:      v.boolean(),
        sortOrder:   v.number(),
        created_at:  v.number(),
    })
        .index("by_slug", ["slug"])
        .index("by_active", ["active"])
        .index("by_section", ["section"])
        .index("by_sort", ["sortOrder"]),
    feeds: defineTable({
        name:        v.string(),
        slug:        v.string(),
        brand:       v.string(),
        description: v.string(),
        price:       v.optional(v.number()),
        priceLabel:  v.string(),
        logo_url:    v.optional(v.string()),
        features:    v.array(v.string()),
        pellet_size: v.optional(v.string()),
        badge:       v.optional(v.string()),
        active:      v.boolean(),
        sortOrder:   v.number(),
        created_at:  v.number(),
    })
        .index("by_brand", ["brand"])
        .index("by_active", ["active"])
        .index("by_sort", ["sortOrder"]),

    testimonials: defineTable({
        name:       v.string(),
        rating:     v.number(),
        message:    v.string(),
        approved:   v.boolean(),
        created_at: v.number(),
    })
        .index("by_approved", ["approved"]),
});
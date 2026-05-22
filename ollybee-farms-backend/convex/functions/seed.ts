import { mutation } from "../_generated/server";
import { v } from "convex/values";

// Seed all initial products into the database
export const seedProducts = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if products already exist
    const existing = await ctx.db.query("products").collect();
    if (existing.length > 0) {
      return { message: "Products already seeded", count: existing.length };
    }

    const products = [
      // Clarias
      { name: "Clarias Fingerlings", slug: "clarias-fingerlings", category: "Clarias", description: "3-4 weeks old, perfect for starting your pond.", price: 25, priceLabel: "per fingerling", features: ["Fast growing variety", "High survival rate", "Disease resistant", "Excellent feed conversion"], sortOrder: 1 },
      { name: "Clarias Post-Fingerlings", slug: "clarias-post-fingerlings", category: "Clarias", description: "5-6 weeks old, established and hardy.", price: 40, priceLabel: "per post-fingerling", features: ["Uniform size grading", "Well adapted to pond conditions", "Ready for grow-out"], sortOrder: 2 },
      { name: "Clarias Juveniles", slug: "clarias-juveniles", category: "Clarias", description: "7-10 weeks old, ready for grow-out ponds.", price: 80, priceLabel: "per juvenile", features: ["Quick time to market", "Substantial starting size", "Higher survival rates"], sortOrder: 3 },

      // Heterobranchus
      { name: "Heterobranchus Fingerlings", slug: "heterobranchus-fingerlings", category: "Heterobranchus", description: "Large-growing species, 3-4 weeks old.", price: 30, priceLabel: "per fingerling", features: ["Premium market value", "Grows to very large size", "Excellent meat yield"], sortOrder: 4 },
      { name: "Heterobranchus Post-Fingerlings", slug: "heterobranchus-post-fingerlings", category: "Heterobranchus", description: "5-6 weeks old, robust and vigorous.", price: 50, priceLabel: "per post-fingerling", features: ["Strong disease resistance", "Fast growth rate", "High feed conversion"], sortOrder: 5 },
      { name: "Heterobranchus Juveniles", slug: "heterobranchus-juveniles", category: "Heterobranchus", description: "7-10 weeks old, substantial size for faster harvest.", price: 100, priceLabel: "per juvenile", features: ["Higher survival in ponds", "Shorter grow-out period", "Premium pricing"], sortOrder: 6 },

      // Hybrid
      { name: "Hybrid Fingerlings", slug: "hybrid-fingerlings", category: "Hybrid", description: "Crossbreed excellence, 3-4 weeks old.", price: 35, priceLabel: "per fingerling", features: ["Superior growth rate", "Best of both parent species", "High demand variety"], sortOrder: 7, badge: "Best Seller" },
      { name: "Hybrid Post-Fingerlings", slug: "hybrid-post-fingerlings", category: "Hybrid", description: "5-6 weeks old, vigorous crossbreed.", price: 60, priceLabel: "per post-fingerling", features: ["Market preferred size", "Excellent hardiness", "Fast grow-out"], sortOrder: 8 },
      { name: "Hybrid Juveniles", slug: "hybrid-juveniles", category: "Hybrid", description: "7-10 weeks old, premium stock.", price: 120, priceLabel: "per juvenile", features: ["Fastest time to table", "Top market prices", "Highest survival rate"], sortOrder: 9 },

      // Nile Tilapia
      { name: "Nile Tilapia Fingerlings", slug: "nile-tilapia-fingerlings", category: "Nile Tilapia", description: "Popular white fish, 3-4 weeks old.", price: 30, priceLabel: "per fingerling", features: ["Fast growth rate", "Mild white flesh", "High market demand"], sortOrder: 10 },
      { name: "Nile Tilapia Post-Fingerlings", slug: "nile-tilapia-post-fingerlings", category: "Nile Tilapia", description: "5-6 weeks old, table-ready potential.", price: 50, priceLabel: "per post-fingerling", features: ["Uniform sizing", "Good pond adaptation", "Growing demand"], sortOrder: 11 },
      { name: "Nile Tilapia Juveniles", slug: "nile-tilapia-juveniles", category: "Nile Tilapia", description: "7-10 weeks old, restaurant favorite.", price: 100, priceLabel: "per juvenile", features: ["Quick to market", "Excellent table quality", "Premium pricing"], sortOrder: 12 },

      // Red Belly Pacu
      { name: "Red Belly Pacu Fingerlings", slug: "red-belly-pacu-fingerlings", category: "Red Belly Pacu", description: "Exotic species, 3-4 weeks old.", price: 25, priceLabel: "per fingerling", features: ["Omnivorous feeding", "Ornamental value", "Growing market demand"], sortOrder: 13 },
      { name: "Red Belly Pacu Juveniles", slug: "red-belly-pacu-juveniles", category: "Red Belly Pacu", description: "7-10 weeks old, unique offering.", price: 40, priceLabel: "per juvenile", features: ["Novelty species", "Dual-purpose fish", "Expanding market"], sortOrder: 14 },

      // Pangasius
      { name: "Pangasius Fingerlings", slug: "pangasius-fingerlings", category: "Pangasius", description: "Fast-growing species, 3-4 weeks old.", price: 35, priceLabel: "per fingerling", features: ["Same fast growth as Nile", "White flaky meat", "Export potential"], sortOrder: 15 },
      { name: "Pangasius Juveniles", slug: "pangasius-juveniles", category: "Pangasius", description: "7-10 weeks old, commercial grade.", price: 60, priceLabel: "per juvenile", features: ["Commercial success", "High yield", "Growing popularity"], sortOrder: 16 },

      // Common Carp
      { name: "Common Carp Fingerlings", slug: "common-carp-fingerlings", category: "Common Carp", description: "Hardy species, 3-4 weeks old.", price: 20, priceLabel: "per fingerling", features: ["Drought resistant", "Easy to raise", "Affordable starter"], sortOrder: 17 },

      // Tilapia (Mango) Mossambicus
      { name: "Tilapia Mossambicus Fingerlings", slug: "tilapia-mossambicus-fingerlings", category: "Tilapia Mossambicus", description: "Hardy tilapia variety, 3-4 weeks old.", price: 25, priceLabel: "per fingerling", features: ["Salt tolerant", "Brackish water adaptable", "Fast reproduction"], sortOrder: 18 },

      // Heterotis
      { name: "Heterotis Fingerlings", slug: "heterotis-fingerlings", category: "Heterotis", description: "Premium species, 3-4 weeks old.", price: 40, priceLabel: "per fingerling", features: ["Growing market demand", "High meat yield", "Export quality"], sortOrder: 19 },
      { name: "Heterotis Juveniles", slug: "heterotis-juveniles", category: "Heterotis", description: "7-10 weeks old, premium grade.", price: 150, priceLabel: "per juvenile", features: ["Rare premium stock", "Excellent growth", "Top market value"], sortOrder: 20 },

      // Processed
      { name: "Smoked Catfish", slug: "smoked-catfish", category: "Processed", description: "Whole smoked catfish, gutted and cleaned. Rich, smoky flavor.", price: 3500, priceLabel: "per kg", features: ["Ready to eat", "Long shelf life", "Rich smoky flavor"], sortOrder: 21 },
      { name: "Fresh Table-Size Catfish", slug: "fresh-table-size-catfish", category: "Processed", description: "Large, live catfish delivered fresh to your doorstep.", price: 2500, priceLabel: "per kg", features: ["Live delivery available", "Premium quality", "Restaurant grade"], sortOrder: 22 },
      { name: "Fresh Table-Size Tilapia", slug: "fresh-table-size-tilapia", category: "Processed", description: "Fresh Nile Tilapia, perfect for households and restaurants.", price: 2000, priceLabel: "per kg", features: ["Mild white flesh", "Clean gutted", "Fresh catch"], sortOrder: 23 },
    ];

    for (const product of products) {
      await ctx.db.insert("products", {
        ...product,
        image_url: product.image_url || undefined,
        badge: product.badge || undefined,
        active: true,
        created_at: Date.now(),
      });
    }

    return { message: `Seeded ${products.length} products`, count: products.length };
  },
});

// Seed feeds into separate table
export const seedFeeds = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("feeds").collect();
    if (existing.length > 0) {
      return { message: "Feeds already seeded", count: existing.length };
    }

    const feeds = [
      {
        name: "Skretting Catfish Pro", slug: "skretting-catfish-pro", brand: "Skretting",
        description: "Premium floating pellets for active growth and health. Optimized protein levels for maximum weight gain.",
        priceLabel: "Contact for pricing", pellet_size: "3mm - 6mm", features: ["High protein (42%)", "Floating pellets", "Optimal growth formula", "Imported quality"],
        sortOrder: 1, badge: "Best Seller",
      },
      {
        name: "Skretting Tilapia Feed", slug: "skretting-tilapia-feed", brand: "Skretting",
        description: "Specialized feed for tilapia with balanced nutrition for rapid growth and good flesh quality.",
        priceLabel: "Contact for pricing", pellet_size: "2mm - 4mm", features: ["Tilapia specific formula", "Floating pellets", "Good FCR", "Vitamin enriched"],
        sortOrder: 2,
      },
      {
        name: "Olam Aqua Nigeria", slug: "olam-aqua-nigeria", brand: "Olam Agri",
        description: "Trusted fish feed brand with balanced nutrition. Locally produced with quality ingredients for Nigerian farms.",
        priceLabel: "Contact for pricing", pellet_size: "2mm - 6mm", features: ["Balanced nutrition", "Cost effective", "Locally produced", "Proven results"],
        sortOrder: 3,
      },
      {
        name: "Olam Fingerling Starter", slug: "olam-fingerling-starter", brand: "Olam Agri",
        description: "Specially formulated starter feed for fingerlings. Fine crumble for easy consumption.",
        priceLabel: "Contact for pricing", pellet_size: "0.8mm - 2mm", features: ["Fine crumble", "High digestibility", "Starter formula", "Good survival rate"],
        sortOrder: 4,
      },
      {
        name: "Prime Aquaculture Feed", slug: "prime-aquaculture-feed", brand: "Prime",
        description: "High-quality feed for maximum weight gain. Premium ingredients for superior fish health and faster harvest.",
        priceLabel: "Contact for pricing", pellet_size: "3mm - 6mm", features: ["Maximum weight gain", "Premium ingredients", "Fast results", "Quality assured"],
        sortOrder: 5,
      },
      {
        name: "Prime Grower Pellets", slug: "prime-grower-pellets", brand: "Prime",
        description: "Grow-out phase feed for optimal size and weight. Designed for the final growth stage before harvest.",
        priceLabel: "Contact for pricing", pellet_size: "4mm - 8mm", features: ["Grow-out formula", "Large pellets", "Weight optimization", "Cost efficient"],
        sortOrder: 6,
      },
    ];

    for (const feed of feeds) {
      await ctx.db.insert("feeds", {
        ...feed,
        price: feed.price || undefined,
        logo_url: feed.logo_url || undefined,
        badge: feed.badge || undefined,
        active: true,
        created_at: Date.now(),
      });
    }

    return { message: `Seeded ${feeds.length} feeds`, count: feeds.length };
  },
});

/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as functions_analytics from "../functions/analytics.js";
import type * as functions_contact from "../functions/contact.js";
import type * as functions_feeds from "../functions/feeds.js";
import type * as functions_news from "../functions/news.js";
import type * as functions_newsletter from "../functions/newsletter.js";
import type * as functions_orders from "../functions/orders.js";
import type * as functions_products from "../functions/products.js";
import type * as functions_seed from "../functions/seed.js";
import type * as functions_storage from "../functions/storage.js";
import type * as functions_testimonials from "../functions/testimonials.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "functions/analytics": typeof functions_analytics;
  "functions/contact": typeof functions_contact;
  "functions/feeds": typeof functions_feeds;
  "functions/news": typeof functions_news;
  "functions/newsletter": typeof functions_newsletter;
  "functions/orders": typeof functions_orders;
  "functions/products": typeof functions_products;
  "functions/seed": typeof functions_seed;
  "functions/storage": typeof functions_storage;
  "functions/testimonials": typeof functions_testimonials;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};

import {
  sqliteTable,
  text,
  integer,
  real,
  index,
} from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

/** Users table – admin and customer accounts */
export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    email: text("email").notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    role: text("role", { enum: ["admin", "customer"] })
      .notNull()
      .default("customer"),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(new Date()),
  },
  (table) => ({
    emailIdx: index("users_email_idx").on(table.email),
    roleIdx: index("users_role_idx").on(table.role),
  }),
);

/** Products table – store catalog */
export const products = sqliteTable(
  "products",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description").default(""),
    price: real("price").notNull(),
    compareAtPrice: real("compare_at_price"),
    image: text("image").default(""),
    category: text("category").default(""),
    stockQuantity: integer("stock_quantity").notNull().default(0),
    isOnSale: integer("is_on_sale", { mode: "boolean" }).default(false),
    status: text("status", { enum: ["in-stock", "sale", "sold-out"] })
      .notNull()
      .default("in-stock"),
    rating: real("rating").default(0),
    reviews: integer("reviews").default(0),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().default(new Date()).$onUpdateFn(() => new Date()),
  },
  (table) => ({
    slugIdx: index("products_slug_idx").on(table.slug),
    categoryIdx: index("products_category_idx").on(table.category),
    statusIdx: index("products_status_idx").on(table.status),
  }),
);

/** Orders table – guest and customer orders */
export const orders = sqliteTable(
  "orders",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    fullName: text("full_name").notNull(),
    phoneNumber: text("phone_number").notNull(),
    deliveryAddress: text("delivery_address").notNull(),
    email: text("email").notNull(),
    items: text("items", { mode: "json" }).notNull(),
    totalAmount: real("total_amount").notNull(),
    status: text("status", { enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"] })
      .notNull()
      .default("pending"),
    customerNote: text("customer_note"),
    idempotencyKey: text("idempotency_key").unique(),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().default(new Date()).$onUpdateFn(() => new Date()),
  },
  (table) => ({
    statusIdx: index("orders_status_idx").on(table.status),
    emailIdx: index("orders_email_idx").on(table.email),
    createdAtIdx: index("orders_created_at_idx").on(table.createdAt),
  }),
);

/** SiteSettings table – singleton for WhatsApp, social links */
export const siteSettings = sqliteTable(
  "site_settings",
  {
    id: text("id").primaryKey().default("singleton"),
    whatsappNumber: text("whatsapp_number").default("+92 371 1327029"),
    whatsappMessage: text("whatsapp_message").default("Hi Herbbo! I would like to ask about your products, availability, and delivery across Pakistan."),
    instagramUrl: text("instagram_url").default(""),
    tiktokUrl: text("tiktok_url").default(""),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().default(new Date()).$onUpdateFn(() => new Date()),
  },
);

/** Testimonials table – customer testimonials */
export const testimonials = sqliteTable(
  "testimonials",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    customerName: text("customer_name").notNull(),
    locationOrRole: text("location_or_role").default(""),
    productName: text("product_name").default(""),
    rating: integer("rating").notNull().default(5),
    quote: text("quote").notNull(),
    isFeatured: integer("is_featured", { mode: "boolean" }).default(true),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(new Date()),
  },
);

/** Zod schemas for validation */
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});
export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const insertSiteSettingsSchema = createInsertSchema(siteSettings).omit({
  id: true,
  updatedAt: true,
});
export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
});

export type User = typeof users.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type SiteSetting = typeof siteSettings.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type NewOrder = typeof orders.$inferInsert;
export type NewSiteSettings = typeof siteSettings.$inferInsert;
export type NewTestimonial = typeof testimonials.$inferInsert;

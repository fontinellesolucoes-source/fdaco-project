import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 20 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Product categories for organizing the catalog
 */
export const categories = mysqlTable("categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  imageUrl: text("imageUrl"),
  displayOrder: int("displayOrder").default(0).notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Category = typeof categories.$inferSelect;
export type InsertCategory = typeof categories.$inferInsert;

/**
 * Products table - main catalog items
 */
export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  categoryId: int("categoryId").notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  description: text("description"),
  shortDescription: varchar("shortDescription", { length: 500 }),
  /** Price in BRL cents (e.g., 15000 = R$ 150,00) */
  priceInCents: int("priceInCents").notNull(),
  /** Original price for showing discounts */
  originalPriceInCents: int("originalPriceInCents"),
  /** Stock quantity */
  stock: int("stock").default(0).notNull(),
  /** Unit of measurement (un, m, kg, m², etc.) */
  unit: varchar("unit", { length: 20 }).default("un").notNull(),
  /** Minimum order quantity */
  minQuantity: int("minQuantity").default(1).notNull(),
  /** SKU for inventory management */
  sku: varchar("sku", { length: 50 }),
  /** Main product image */
  imageUrl: text("imageUrl"),
  /** Additional images (JSON array of URLs) */
  images: text("images"),
  /** Technical specifications (JSON) */
  specifications: text("specifications"),
  /** Product weight in grams for shipping */
  weightInGrams: int("weightInGrams"),
  /** Is product featured on homepage */
  isFeatured: boolean("isFeatured").default(false).notNull(),
  /** Is product active and visible */
  isActive: boolean("isActive").default(true).notNull(),
  /** SEO meta title */
  metaTitle: varchar("metaTitle", { length: 200 }),
  /** SEO meta description */
  metaDescription: varchar("metaDescription", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

/**
 * Shopping cart for logged-in users
 */
export const carts = mysqlTable("carts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Cart = typeof carts.$inferSelect;
export type InsertCart = typeof carts.$inferInsert;

/**
 * Cart items - products in a shopping cart
 */
export const cartItems = mysqlTable("cart_items", {
  id: int("id").autoincrement().primaryKey(),
  cartId: int("cartId").notNull(),
  productId: int("productId").notNull(),
  quantity: int("quantity").default(1).notNull(),
  /** Price at time of adding to cart (in cents) */
  priceInCents: int("priceInCents").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = typeof cartItems.$inferInsert;

/**
 * Customer addresses for shipping
 */
export const addresses = mysqlTable("addresses", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  label: varchar("label", { length: 50 }), // "Casa", "Trabalho", etc.
  recipientName: varchar("recipientName", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  street: varchar("street", { length: 200 }).notNull(),
  number: varchar("number", { length: 20 }).notNull(),
  complement: varchar("complement", { length: 100 }),
  neighborhood: varchar("neighborhood", { length: 100 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 2 }).notNull(),
  zipCode: varchar("zipCode", { length: 10 }).notNull(),
  isDefault: boolean("isDefault").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Address = typeof addresses.$inferSelect;
export type InsertAddress = typeof addresses.$inferInsert;

/**
 * Orders - completed purchases
 */
export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  /** Order number for display (e.g., FD-2024-0001) */
  orderNumber: varchar("orderNumber", { length: 20 }).notNull().unique(),
  userId: int("userId").notNull(),
  /** Order status */
  status: mysqlEnum("status", [
    "pending",           // Aguardando pagamento
    "paid",              // Pago
    "processing",        // Em processamento
    "shipped",           // Enviado
    "delivered",         // Entregue
    "cancelled",         // Cancelado
    "refunded"           // Reembolsado
  ]).default("pending").notNull(),
  /** Payment method */
  paymentMethod: mysqlEnum("paymentMethod", [
    "pix",
    "credit_card",
    "boleto",
    "transfer"
  ]),
  /** Payment status */
  paymentStatus: mysqlEnum("paymentStatus", [
    "pending",
    "processing",
    "approved",
    "declined",
    "refunded"
  ]).default("pending").notNull(),
  /** External payment ID (Stripe, etc.) */
  paymentId: varchar("paymentId", { length: 100 }),
  /** Subtotal in cents */
  subtotalInCents: int("subtotalInCents").notNull(),
  /** Shipping cost in cents */
  shippingInCents: int("shippingInCents").default(0).notNull(),
  /** Discount in cents */
  discountInCents: int("discountInCents").default(0).notNull(),
  /** Total in cents */
  totalInCents: int("totalInCents").notNull(),
  /** Shipping address (JSON snapshot) */
  shippingAddress: text("shippingAddress"),
  /** Customer notes */
  notes: text("notes"),
  /** Admin internal notes */
  adminNotes: text("adminNotes"),
  /** Tracking code for shipping */
  trackingCode: varchar("trackingCode", { length: 100 }),
  /** Estimated delivery date */
  estimatedDelivery: timestamp("estimatedDelivery"),
  /** Actual delivery date */
  deliveredAt: timestamp("deliveredAt"),
  /** Payment confirmation date */
  paidAt: timestamp("paidAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

/**
 * Order items - products in an order (snapshot at time of purchase)
 */
export const orderItems = mysqlTable("order_items", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  productId: int("productId").notNull(),
  /** Product name at time of purchase */
  productName: varchar("productName", { length: 200 }).notNull(),
  /** Product SKU at time of purchase */
  productSku: varchar("productSku", { length: 50 }),
  /** Product image at time of purchase */
  productImage: text("productImage"),
  /** Unit price in cents */
  unitPriceInCents: int("unitPriceInCents").notNull(),
  quantity: int("quantity").notNull(),
  /** Total for this line item in cents */
  totalInCents: int("totalInCents").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;

import { eq, and, desc, asc, sql, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, users, 
  categories, InsertCategory, Category,
  products, InsertProduct, Product,
  carts, InsertCart, Cart,
  cartItems, InsertCartItem, CartItem,
  orders, InsertOrder, Order,
  orderItems, InsertOrderItem, OrderItem,
  addresses, InsertAddress, Address
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============================================
// USER QUERIES
// ============================================

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod", "phone"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============================================
// CATEGORY QUERIES
// ============================================

export async function getAllCategories(includeInactive = false) {
  const db = await getDb();
  if (!db) return [];

  if (includeInactive) {
    return db.select().from(categories).orderBy(asc(categories.displayOrder));
  }
  return db.select().from(categories)
    .where(eq(categories.isActive, true))
    .orderBy(asc(categories.displayOrder));
}

export async function getCategoryById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(categories).where(eq(categories.id, id)).limit(1);
  return result[0];
}

export async function getCategoryBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  return result[0];
}

export async function createCategory(data: InsertCategory) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(categories).values(data);
  return { id: Number(result[0].insertId), ...data };
}

export async function updateCategory(id: number, data: Partial<InsertCategory>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(categories).set(data).where(eq(categories.id, id));
  return getCategoryById(id);
}

export async function deleteCategory(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(categories).where(eq(categories.id, id));
}

// ============================================
// PRODUCT QUERIES
// ============================================

export async function getAllProducts(options?: {
  categoryId?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  search?: string;
  limit?: number;
  offset?: number;
}) {
  const db = await getDb();
  if (!db) return { products: [], total: 0 };

  const conditions = [];
  
  if (options?.categoryId) {
    conditions.push(eq(products.categoryId, options.categoryId));
  }
  if (options?.isActive !== undefined) {
    conditions.push(eq(products.isActive, options.isActive));
  }
  if (options?.isFeatured !== undefined) {
    conditions.push(eq(products.isFeatured, options.isFeatured));
  }
  if (options?.search) {
    conditions.push(like(products.name, `%${options.search}%`));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  // Get total count
  const countResult = await db.select({ count: sql<number>`count(*)` })
    .from(products)
    .where(whereClause);
  const total = countResult[0]?.count ?? 0;

  // Get products
  let query = db.select().from(products).where(whereClause).orderBy(desc(products.createdAt));
  
  if (options?.limit) {
    query = query.limit(options.limit) as typeof query;
  }
  if (options?.offset) {
    query = query.offset(options.offset) as typeof query;
  }

  const productList = await query;

  return { products: productList, total };
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result[0];
}

export async function getProductBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return result[0];
}

export async function createProduct(data: InsertProduct) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(products).values(data);
  return { id: Number(result[0].insertId), ...data };
}

export async function updateProduct(id: number, data: Partial<InsertProduct>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(products).set(data).where(eq(products.id, id));
  return getProductById(id);
}

export async function deleteProduct(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(products).where(eq(products.id, id));
}

export async function getFeaturedProducts(limit = 8) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(products)
    .where(and(eq(products.isActive, true), eq(products.isFeatured, true)))
    .orderBy(desc(products.createdAt))
    .limit(limit);
}

// ============================================
// CART QUERIES
// ============================================

export async function getOrCreateCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Try to find existing cart
  const existing = await db.select().from(carts).where(eq(carts.userId, userId)).limit(1);
  if (existing[0]) return existing[0];

  // Create new cart
  const result = await db.insert(carts).values({ userId });
  return { id: Number(result[0].insertId), userId, createdAt: new Date(), updatedAt: new Date() };
}

export async function getCartItems(cartId: number) {
  const db = await getDb();
  if (!db) return [];

  const items = await db.select().from(cartItems).where(eq(cartItems.cartId, cartId));
  
  // Fetch product details for each item
  const itemsWithProducts = await Promise.all(
    items.map(async (item) => {
      const product = await getProductById(item.productId);
      return { ...item, product };
    })
  );

  return itemsWithProducts;
}

export async function addToCart(cartId: number, productId: number, quantity: number, priceInCents: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Check if item already exists in cart
  const existing = await db.select().from(cartItems)
    .where(and(eq(cartItems.cartId, cartId), eq(cartItems.productId, productId)))
    .limit(1);

  if (existing[0]) {
    // Update quantity
    await db.update(cartItems)
      .set({ quantity: existing[0].quantity + quantity })
      .where(eq(cartItems.id, existing[0].id));
    return { ...existing[0], quantity: existing[0].quantity + quantity };
  }

  // Add new item
  const result = await db.insert(cartItems).values({ cartId, productId, quantity, priceInCents });
  return { id: Number(result[0].insertId), cartId, productId, quantity, priceInCents };
}

export async function updateCartItemQuantity(itemId: number, quantity: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (quantity <= 0) {
    await db.delete(cartItems).where(eq(cartItems.id, itemId));
    return null;
  }

  await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, itemId));
  const result = await db.select().from(cartItems).where(eq(cartItems.id, itemId)).limit(1);
  return result[0];
}

export async function removeFromCart(itemId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(cartItems).where(eq(cartItems.id, itemId));
}

export async function clearCart(cartId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(cartItems).where(eq(cartItems.cartId, cartId));
}

// ============================================
// ADDRESS QUERIES
// ============================================

export async function getUserAddresses(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(addresses).where(eq(addresses.userId, userId)).orderBy(desc(addresses.isDefault));
}

export async function createAddress(data: InsertAddress) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // If this is the first address or marked as default, update others
  if (data.isDefault) {
    await db.update(addresses).set({ isDefault: false }).where(eq(addresses.userId, data.userId));
  }

  const result = await db.insert(addresses).values(data);
  return { id: Number(result[0].insertId), ...data };
}

export async function updateAddress(id: number, data: Partial<InsertAddress>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // If setting as default, unset others
  if (data.isDefault) {
    const existing = await db.select().from(addresses).where(eq(addresses.id, id)).limit(1);
    if (existing[0]) {
      await db.update(addresses).set({ isDefault: false }).where(eq(addresses.userId, existing[0].userId));
    }
  }

  await db.update(addresses).set(data).where(eq(addresses.id, id));
  const result = await db.select().from(addresses).where(eq(addresses.id, id)).limit(1);
  return result[0];
}

export async function deleteAddress(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(addresses).where(eq(addresses.id, id));
}

// ============================================
// ORDER QUERIES
// ============================================

export async function generateOrderNumber() {
  const year = new Date().getFullYear();
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Get count of orders this year
  const countResult = await db.select({ count: sql<number>`count(*)` })
    .from(orders)
    .where(like(orders.orderNumber, `FD-${year}-%`));
  
  const count = (countResult[0]?.count ?? 0) + 1;
  return `FD-${year}-${String(count).padStart(4, '0')}`;
}

export async function createOrder(data: InsertOrder, items: Omit<InsertOrderItem, 'orderId'>[]) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Create order
  const orderResult = await db.insert(orders).values(data);
  const orderId = Number(orderResult[0].insertId);

  // Create order items
  for (const item of items) {
    await db.insert(orderItems).values({ ...item, orderId });
  }

  return getOrderById(orderId);
}

export async function getOrderById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  if (!result[0]) return undefined;

  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, id));
  return { ...result[0], items };
}

export async function getOrderByNumber(orderNumber: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1);
  if (!result[0]) return undefined;

  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, result[0].id));
  return { ...result[0], items };
}

export async function getUserOrders(userId: number, limit = 20, offset = 0) {
  const db = await getDb();
  if (!db) return { orders: [], total: 0 };

  const countResult = await db.select({ count: sql<number>`count(*)` })
    .from(orders)
    .where(eq(orders.userId, userId));
  const total = countResult[0]?.count ?? 0;

  const orderList = await db.select().from(orders)
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt))
    .limit(limit)
    .offset(offset);

  return { orders: orderList, total };
}

export async function getAllOrders(options?: {
  status?: Order['status'];
  limit?: number;
  offset?: number;
}) {
  const db = await getDb();
  if (!db) return { orders: [], total: 0 };

  const conditions = [];
  if (options?.status) {
    conditions.push(eq(orders.status, options.status));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const countResult = await db.select({ count: sql<number>`count(*)` })
    .from(orders)
    .where(whereClause);
  const total = countResult[0]?.count ?? 0;

  let query = db.select().from(orders).where(whereClause).orderBy(desc(orders.createdAt));
  
  if (options?.limit) {
    query = query.limit(options.limit) as typeof query;
  }
  if (options?.offset) {
    query = query.offset(options.offset) as typeof query;
  }

  const orderList = await query;

  return { orders: orderList, total };
}

export async function updateOrderStatus(id: number, status: Order['status'], adminNotes?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const updateData: Partial<InsertOrder> = { status };
  
  if (status === 'delivered') {
    updateData.deliveredAt = new Date();
  }
  if (adminNotes) {
    updateData.adminNotes = adminNotes;
  }

  await db.update(orders).set(updateData).where(eq(orders.id, id));
  return getOrderById(id);
}

export async function updateOrderPayment(id: number, paymentStatus: Order['paymentStatus'], paymentId?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const updateData: Partial<InsertOrder> = { paymentStatus };
  
  if (paymentId) {
    updateData.paymentId = paymentId;
  }
  if (paymentStatus === 'approved') {
    updateData.paidAt = new Date();
    updateData.status = 'paid';
  }

  await db.update(orders).set(updateData).where(eq(orders.id, id));
  return getOrderById(id);
}

export async function updateOrderTracking(id: number, trackingCode: string, estimatedDelivery?: Date) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const updateData: Partial<InsertOrder> = { trackingCode, status: 'shipped' };
  if (estimatedDelivery) {
    updateData.estimatedDelivery = estimatedDelivery;
  }

  await db.update(orders).set(updateData).where(eq(orders.id, id));
  return getOrderById(id);
}

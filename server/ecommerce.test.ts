import { describe, expect, it, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

// Mock user for tests
function createUserContext(role: 'user' | 'admin' = 'user'): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user-123",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createAnonymousContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("Category Router", () => {
  describe("list (public)", () => {
    it("returns an array of categories", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.category.list();
      
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("listAll (admin)", () => {
    it("throws FORBIDDEN for non-admin users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      await expect(caller.category.listAll()).rejects.toThrow("Acesso restrito a administradores");
    });

    it("returns all categories for admin users", async () => {
      const ctx = createUserContext('admin');
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.category.listAll();
      
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("getBySlug (public)", () => {
    it("returns undefined for non-existent slug", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.category.getBySlug({ slug: "non-existent-category" });
      
      expect(result).toBeUndefined();
    });
  });

  describe("create (admin)", () => {
    it("throws FORBIDDEN for non-admin users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.category.create({
          name: "Test Category",
          slug: "test-category",
        })
      ).rejects.toThrow("Acesso restrito a administradores");
    });
  });
});

describe("Product Router", () => {
  describe("list (public)", () => {
    it("returns products with pagination info", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.product.list({});
      
      expect(result).toHaveProperty("products");
      expect(result).toHaveProperty("total");
      expect(Array.isArray(result.products)).toBe(true);
      expect(typeof result.total).toBe("number");
    });

    it("accepts search parameter", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.product.list({ search: "telha" });
      
      expect(result).toHaveProperty("products");
      expect(Array.isArray(result.products)).toBe(true);
    });

    it("accepts categoryId filter", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.product.list({ categoryId: 1 });
      
      expect(result).toHaveProperty("products");
      expect(Array.isArray(result.products)).toBe(true);
    });

    it("respects limit parameter", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.product.list({ limit: 5 });
      
      expect(result.products.length).toBeLessThanOrEqual(5);
    });
  });

  describe("listAll (admin)", () => {
    it("throws FORBIDDEN for non-admin users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      await expect(caller.product.listAll({})).rejects.toThrow("Acesso restrito a administradores");
    });

    it("returns all products for admin users", async () => {
      const ctx = createUserContext('admin');
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.product.listAll({});
      
      expect(result).toHaveProperty("products");
      expect(result).toHaveProperty("total");
    });
  });

  describe("getBySlug (public)", () => {
    it("throws NOT_FOUND for non-existent slug", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.product.getBySlug({ slug: "non-existent-product" })
      ).rejects.toThrow("Produto não encontrado");
    });
  });

  describe("create (admin)", () => {
    it("throws FORBIDDEN for non-admin users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.product.create({
          name: "Test Product",
          slug: "test-product",
          priceInCents: 10000,
          unit: "unidade",
        })
      ).rejects.toThrow("Acesso restrito a administradores");
    });
  });
});

describe("Cart Router", () => {
  describe("get (protected)", () => {
    it("throws UNAUTHORIZED for anonymous users", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(caller.cart.get()).rejects.toThrow();
    });

    it("returns cart data for authenticated users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.cart.get();
      
      expect(result).toHaveProperty("items");
      expect(result).toHaveProperty("subtotal");
      expect(result).toHaveProperty("itemCount");
      expect(Array.isArray(result.items)).toBe(true);
    });
  });

  describe("addItem (protected)", () => {
    it("throws UNAUTHORIZED for anonymous users", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.cart.addItem({ productId: 1, quantity: 1 })
      ).rejects.toThrow();
    });
  });

  describe("updateQuantity (protected)", () => {
    it("throws UNAUTHORIZED for anonymous users", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.cart.updateQuantity({ itemId: 1, quantity: 2 })
      ).rejects.toThrow();
    });
  });

  describe("removeItem (protected)", () => {
    it("throws UNAUTHORIZED for anonymous users", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.cart.removeItem({ itemId: 1 })
      ).rejects.toThrow();
    });
  });

  describe("clear (protected)", () => {
    it("throws UNAUTHORIZED for anonymous users", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(caller.cart.clear()).rejects.toThrow();
    });
  });
});

describe("Order Router", () => {
  describe("create (protected)", () => {
    it("throws UNAUTHORIZED for anonymous users", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.order.create({
          addressId: 1,
          paymentMethod: "pix",
        })
      ).rejects.toThrow();
    });
  });

  describe("myOrders (protected)", () => {
    it("throws UNAUTHORIZED for anonymous users", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(caller.order.myOrders()).rejects.toThrow();
    });

    it("returns orders for authenticated users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.order.myOrders();
      
      expect(result).toHaveProperty("orders");
      expect(result).toHaveProperty("total");
      expect(Array.isArray(result.orders)).toBe(true);
    });
  });

  describe("listAll (admin)", () => {
    it("throws FORBIDDEN for non-admin users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      await expect(caller.order.listAll({})).rejects.toThrow("Acesso restrito a administradores");
    });

    it("returns all orders for admin users", async () => {
      const ctx = createUserContext('admin');
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.order.listAll({});
      
      expect(result).toHaveProperty("orders");
      expect(result).toHaveProperty("total");
    });
  });

  describe("getById (admin)", () => {
    it("throws FORBIDDEN for non-admin users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      await expect(caller.order.getById({ id: 1 })).rejects.toThrow("Acesso restrito a administradores");
    });
  });

  describe("updateStatus (admin)", () => {
    it("throws FORBIDDEN for non-admin users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.order.updateStatus({ id: 1, status: "paid" })
      ).rejects.toThrow("Acesso restrito a administradores");
    });
  });
});

describe("Address Router", () => {
  describe("list (protected)", () => {
    it("throws UNAUTHORIZED for anonymous users", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(caller.address.list()).rejects.toThrow();
    });

    it("returns addresses for authenticated users", async () => {
      const ctx = createUserContext('user');
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.address.list();
      
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("create (protected)", () => {
    it("throws UNAUTHORIZED for anonymous users", async () => {
      const ctx = createAnonymousContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.address.create({
          recipientName: "Test User",
          street: "Test Street",
          number: "123",
          neighborhood: "Test Neighborhood",
          city: "Test City",
          state: "AM",
          zipCode: "69000-000",
        })
      ).rejects.toThrow();
    });
  });
});

import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import * as db from "./db";

// Admin procedure - requires admin role
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Acesso restrito a administradores' });
  }
  return next({ ctx });
});

// ============================================
// CATEGORY ROUTER
// ============================================
const categoryRouter = router({
  // Public: List all active categories
  list: publicProcedure.query(async () => {
    return db.getAllCategories(false);
  }),

  // Admin: List all categories including inactive
  listAll: adminProcedure.query(async () => {
    return db.getAllCategories(true);
  }),

  // Public: Get category by slug
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      return db.getCategoryBySlug(input.slug);
    }),

  // Admin: Create category
  create: adminProcedure
    .input(z.object({
      name: z.string().min(1).max(100),
      slug: z.string().min(1).max(100),
      description: z.string().optional(),
      imageUrl: z.string().optional(),
      displayOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      return db.createCategory(input);
    }),

  // Admin: Update category
  update: adminProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).max(100).optional(),
      slug: z.string().min(1).max(100).optional(),
      description: z.string().optional(),
      imageUrl: z.string().optional(),
      displayOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      return db.updateCategory(id, data);
    }),

  // Admin: Delete category
  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.deleteCategory(input.id);
      return { success: true };
    }),
});

// ============================================
// PRODUCT ROUTER
// ============================================
const productRouter = router({
  // Public: List products with filters
  list: publicProcedure
    .input(z.object({
      categoryId: z.number().optional(),
      search: z.string().optional(),
      limit: z.number().min(1).max(100).optional(),
      offset: z.number().min(0).optional(),
    }).optional())
    .query(async ({ input }) => {
      return db.getAllProducts({
        ...input,
        isActive: true, // Only show active products publicly
      });
    }),

  // Admin: List all products including inactive
  listAll: adminProcedure
    .input(z.object({
      categoryId: z.number().optional(),
      search: z.string().optional(),
      limit: z.number().min(1).max(100).optional(),
      offset: z.number().min(0).optional(),
    }).optional())
    .query(async ({ input }) => {
      return db.getAllProducts(input);
    }),

  // Public: Get featured products
  featured: publicProcedure
    .input(z.object({ limit: z.number().min(1).max(20).optional() }).optional())
    .query(async ({ input }) => {
      return db.getFeaturedProducts(input?.limit ?? 8);
    }),

  // Public: Get product by slug
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const product = await db.getProductBySlug(input.slug);
      if (!product || !product.isActive) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Produto não encontrado' });
      }
      return product;
    }),

  // Public: Get product by ID
  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const product = await db.getProductById(input.id);
      if (!product) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Produto não encontrado' });
      }
      return product;
    }),

  // Admin: Create product
  create: adminProcedure
    .input(z.object({
      categoryId: z.number(),
      name: z.string().min(1).max(200),
      slug: z.string().min(1).max(200),
      description: z.string().optional(),
      shortDescription: z.string().max(500).optional(),
      priceInCents: z.number().min(0),
      originalPriceInCents: z.number().min(0).optional(),
      stock: z.number().min(0).optional(),
      unit: z.string().max(20).optional(),
      minQuantity: z.number().min(1).optional(),
      sku: z.string().max(50).optional(),
      imageUrl: z.string().optional(),
      images: z.string().optional(), // JSON string
      specifications: z.string().optional(), // JSON string
      weightInGrams: z.number().optional(),
      isFeatured: z.boolean().optional(),
      isActive: z.boolean().optional(),
      metaTitle: z.string().max(200).optional(),
      metaDescription: z.string().max(500).optional(),
    }))
    .mutation(async ({ input }) => {
      return db.createProduct(input);
    }),

  // Admin: Update product
  update: adminProcedure
    .input(z.object({
      id: z.number(),
      categoryId: z.number().optional(),
      name: z.string().min(1).max(200).optional(),
      slug: z.string().min(1).max(200).optional(),
      description: z.string().optional(),
      shortDescription: z.string().max(500).optional(),
      priceInCents: z.number().min(0).optional(),
      originalPriceInCents: z.number().min(0).optional(),
      stock: z.number().min(0).optional(),
      unit: z.string().max(20).optional(),
      minQuantity: z.number().min(1).optional(),
      sku: z.string().max(50).optional(),
      imageUrl: z.string().optional(),
      images: z.string().optional(),
      specifications: z.string().optional(),
      weightInGrams: z.number().optional(),
      isFeatured: z.boolean().optional(),
      isActive: z.boolean().optional(),
      metaTitle: z.string().max(200).optional(),
      metaDescription: z.string().max(500).optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      return db.updateProduct(id, data);
    }),

  // Admin: Delete product
  delete: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.deleteProduct(input.id);
      return { success: true };
    }),
});

// ============================================
// CART ROUTER
// ============================================
const cartRouter = router({
  // Get current user's cart
  get: protectedProcedure.query(async ({ ctx }) => {
    const cart = await db.getOrCreateCart(ctx.user.id);
    const items = await db.getCartItems(cart.id);
    
    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + (item.priceInCents * item.quantity), 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      cart,
      items,
      subtotal,
      itemCount,
    };
  }),

  // Add item to cart
  addItem: protectedProcedure
    .input(z.object({
      productId: z.number(),
      quantity: z.number().min(1),
    }))
    .mutation(async ({ ctx, input }) => {
      // Get product to verify it exists and get price
      const product = await db.getProductById(input.productId);
      if (!product || !product.isActive) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Produto não encontrado' });
      }

      // Check stock
      if (product.stock < input.quantity) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'Quantidade indisponível em estoque' });
      }

      // Check minimum quantity
      if (input.quantity < product.minQuantity) {
        throw new TRPCError({ 
          code: 'BAD_REQUEST', 
          message: `Quantidade mínima: ${product.minQuantity} ${product.unit}` 
        });
      }

      const cart = await db.getOrCreateCart(ctx.user.id);
      await db.addToCart(cart.id, input.productId, input.quantity, product.priceInCents);

      return { success: true };
    }),

  // Update item quantity
  updateQuantity: protectedProcedure
    .input(z.object({
      itemId: z.number(),
      quantity: z.number().min(0),
    }))
    .mutation(async ({ input }) => {
      await db.updateCartItemQuantity(input.itemId, input.quantity);
      return { success: true };
    }),

  // Remove item from cart
  removeItem: protectedProcedure
    .input(z.object({ itemId: z.number() }))
    .mutation(async ({ input }) => {
      await db.removeFromCart(input.itemId);
      return { success: true };
    }),

  // Clear cart
  clear: protectedProcedure.mutation(async ({ ctx }) => {
    const cart = await db.getOrCreateCart(ctx.user.id);
    await db.clearCart(cart.id);
    return { success: true };
  }),
});

// ============================================
// ADDRESS ROUTER
// ============================================
const addressRouter = router({
  // List user's addresses
  list: protectedProcedure.query(async ({ ctx }) => {
    return db.getUserAddresses(ctx.user.id);
  }),

  // Create address
  create: protectedProcedure
    .input(z.object({
      label: z.string().max(50).optional(),
      recipientName: z.string().min(1).max(100),
      phone: z.string().max(20).optional(),
      street: z.string().min(1).max(200),
      number: z.string().min(1).max(20),
      complement: z.string().max(100).optional(),
      neighborhood: z.string().min(1).max(100),
      city: z.string().min(1).max(100),
      state: z.string().length(2),
      zipCode: z.string().min(8).max(10),
      isDefault: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      return db.createAddress({ ...input, userId: ctx.user.id });
    }),

  // Update address
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      label: z.string().max(50).optional(),
      recipientName: z.string().min(1).max(100).optional(),
      phone: z.string().max(20).optional(),
      street: z.string().min(1).max(200).optional(),
      number: z.string().min(1).max(20).optional(),
      complement: z.string().max(100).optional(),
      neighborhood: z.string().min(1).max(100).optional(),
      city: z.string().min(1).max(100).optional(),
      state: z.string().length(2).optional(),
      zipCode: z.string().min(8).max(10).optional(),
      isDefault: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      return db.updateAddress(id, data);
    }),

  // Delete address
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.deleteAddress(input.id);
      return { success: true };
    }),
});

// ============================================
// ORDER ROUTER
// ============================================
const orderRouter = router({
  // Create order from cart
  create: protectedProcedure
    .input(z.object({
      addressId: z.number(),
      paymentMethod: z.enum(['pix', 'credit_card', 'boleto', 'transfer']),
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // Get cart items
      const cart = await db.getOrCreateCart(ctx.user.id);
      const cartItems = await db.getCartItems(cart.id);

      if (cartItems.length === 0) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'Carrinho vazio' });
      }

      // Get address
      const addresses = await db.getUserAddresses(ctx.user.id);
      const address = addresses.find(a => a.id === input.addressId);
      if (!address) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Endereço não encontrado' });
      }

      // Calculate totals
      const subtotal = cartItems.reduce((sum, item) => sum + (item.priceInCents * item.quantity), 0);
      const shipping = 0; // TODO: Calculate shipping based on address
      const discount = 0;
      const total = subtotal + shipping - discount;

      // Generate order number
      const orderNumber = await db.generateOrderNumber();

      // Create order
      const order = await db.createOrder(
        {
          orderNumber,
          userId: ctx.user.id,
          status: 'pending',
          paymentMethod: input.paymentMethod,
          paymentStatus: 'pending',
          subtotalInCents: subtotal,
          shippingInCents: shipping,
          discountInCents: discount,
          totalInCents: total,
          shippingAddress: JSON.stringify(address),
          notes: input.notes,
        },
        cartItems.map(item => ({
          productId: item.productId,
          productName: item.product?.name ?? 'Produto',
          productSku: item.product?.sku ?? undefined,
          productImage: item.product?.imageUrl ?? undefined,
          unitPriceInCents: item.priceInCents,
          quantity: item.quantity,
          totalInCents: item.priceInCents * item.quantity,
        }))
      );

      // Clear cart after order creation
      await db.clearCart(cart.id);

      return order;
    }),

  // Get user's orders
  myOrders: protectedProcedure
    .input(z.object({
      limit: z.number().min(1).max(50).optional(),
      offset: z.number().min(0).optional(),
    }).optional())
    .query(async ({ ctx, input }) => {
      return db.getUserOrders(ctx.user.id, input?.limit ?? 20, input?.offset ?? 0);
    }),

  // Get order by number (user can only see their own)
  getByNumber: protectedProcedure
    .input(z.object({ orderNumber: z.string() }))
    .query(async ({ ctx, input }) => {
      const order = await db.getOrderByNumber(input.orderNumber);
      if (!order || order.userId !== ctx.user.id) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Pedido não encontrado' });
      }
      return order;
    }),

  // Admin: List all orders
  listAll: adminProcedure
    .input(z.object({
      status: z.enum(['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']).optional(),
      limit: z.number().min(1).max(100).optional(),
      offset: z.number().min(0).optional(),
    }).optional())
    .query(async ({ input }) => {
      return db.getAllOrders(input);
    }),

  // Admin: Get order details
  getById: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const order = await db.getOrderById(input.id);
      if (!order) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Pedido não encontrado' });
      }
      return order;
    }),

  // Admin: Update order status
  updateStatus: adminProcedure
    .input(z.object({
      id: z.number(),
      status: z.enum(['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']),
      adminNotes: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      return db.updateOrderStatus(input.id, input.status, input.adminNotes);
    }),

  // Admin: Update tracking
  updateTracking: adminProcedure
    .input(z.object({
      id: z.number(),
      trackingCode: z.string(),
      estimatedDelivery: z.date().optional(),
    }))
    .mutation(async ({ input }) => {
      return db.updateOrderTracking(input.id, input.trackingCode, input.estimatedDelivery);
    }),
});

// ============================================
// MAIN APP ROUTER
// ============================================
export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // E-commerce routers
  category: categoryRouter,
  product: productRouter,
  cart: cartRouter,
  address: addressRouter,
  order: orderRouter,
});

export type AppRouter = typeof appRouter;

import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage, type ProductCategory, productCategories } from "./storage";
import { z } from "zod";

const shippingInfoSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(10),
  address: z.string().min(5),
  city: z.string().min(2),
  state: z.string().min(2),
  zipCode: z.string().min(5),
  country: z.string().min(2),
});

const createOrderSchema = z.object({
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().min(1),
  })),
  shippingInfo: shippingInfoSchema,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/products", async (req, res) => {
    try {
      const { categories, minPrice, maxPrice, brands, inStockOnly, sortBy, featured } = req.query;

      if (featured === "true") {
        const featuredProducts = await storage.getFeaturedProducts();
        return res.json(featuredProducts);
      }

      const options: {
        categories?: ProductCategory[];
        minPrice?: number;
        maxPrice?: number;
        brands?: string[];
        inStockOnly?: boolean;
        sortBy?: string;
      } = {};

      if (categories) {
        const categoryArray = (categories as string).split(",").filter((c): c is ProductCategory => 
          productCategories.includes(c as ProductCategory)
        );
        if (categoryArray.length > 0) {
          options.categories = categoryArray;
        }
      }

      if (minPrice) {
        options.minPrice = parseFloat(minPrice as string);
      }

      if (maxPrice) {
        options.maxPrice = parseFloat(maxPrice as string);
      }

      if (brands) {
        options.brands = (brands as string).split(",");
      }

      if (inStockOnly === "true") {
        options.inStockOnly = true;
      }

      if (sortBy) {
        options.sortBy = sortBy as string;
      }

      const products = await storage.filterProducts(options);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.get("/api/products/category/:category", async (req, res) => {
    try {
      const category = req.params.category as ProductCategory;
      if (!productCategories.includes(category)) {
        return res.status(400).json({ error: "Invalid category" });
      }
      const products = await storage.getProductsByCategory(category);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products by category:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const validatedData = createOrderSchema.parse(req.body);
      
      let subtotal = 0;
      for (const item of validatedData.items) {
        const product = await storage.getProductById(item.productId);
        if (!product) {
          return res.status(400).json({ error: `Product ${item.productId} not found` });
        }
        if (!product.inStock) {
          return res.status(400).json({ error: `Product ${product.name} is out of stock` });
        }
        subtotal += product.price * item.quantity;
      }

      const shipping = subtotal >= 500 ? 0 : 29.99;
      const tax = subtotal * 0.08;
      const total = subtotal + shipping + tax;

      const order = await storage.createOrder({
        items: validatedData.items,
        shippingInfo: validatedData.shippingInfo,
        subtotal,
        shipping,
        tax,
        total,
      });

      res.status(201).json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid order data", details: error.errors });
      }
      console.error("Error creating order:", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  app.get("/api/brands", async (_req, res) => {
    try {
      const products = await storage.getAllProducts();
      const brands = [...new Set(products.map((p) => p.brand))];
      res.json(brands);
    } catch (error) {
      console.error("Error fetching brands:", error);
      res.status(500).json({ error: "Failed to fetch brands" });
    }
  });

  return httpServer;
}

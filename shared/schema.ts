import { z } from "zod";

export const productCategories = ["mirrorless", "dslr", "compact", "medium-format", "cinema"] as const;
export type ProductCategory = typeof productCategories[number];

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  specs: {
    megapixels: number;
    sensorType: string;
    iso: string;
    video: string;
    lensMount?: string;
  };
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
}

export const shippingInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zipCode: z.string().min(5, "Valid ZIP code is required"),
  country: z.string().min(2, "Country is required"),
});

export type ShippingInfo = z.infer<typeof shippingInfoSchema>;

export interface Order {
  id: string;
  items: (CartItem & { product: Product })[];
  shippingInfo: ShippingInfo;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered";
  createdAt: string;
}

export const insertOrderSchema = z.object({
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().min(1),
  })),
  shippingInfo: shippingInfoSchema,
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;

export interface ProductFilters {
  categories?: ProductCategory[];
  minPrice?: number;
  maxPrice?: number;
  brands?: string[];
  inStock?: boolean;
  sortBy?: "price-asc" | "price-desc" | "name" | "newest";
}

export const users = {} as any;
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = { id: string; username: string; password: string };

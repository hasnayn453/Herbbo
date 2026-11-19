"use server";

import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address").max(254),
  password: z.string().min(6, "Password must be at least 6 characters").max(128),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address").max(254),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(128)
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export const productSchema = z.object({
  name: z.string().min(1, "Product name is required").max(200),
  price: z.number().positive("Price must be positive").max(1000000),
  category: z.string().min(1, "Category is required"),
  status: z.enum(["in-stock", "sold-out", "sale"]),
  image: z.string().url("Invalid image URL").optional().or(z.literal("")),
  rating: z.number().min(0).max(5).default(0),
  reviews: z.number().int().min(0).default(0),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProductInput = z.infer<typeof productSchema>;

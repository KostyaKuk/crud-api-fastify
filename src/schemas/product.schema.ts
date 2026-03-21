import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1).max(100),
  price: z.number().positive(),
  description: z.string().optional(),
  category: z.string().optional(),
  inStock: z.boolean().default(true),
  createdAt: z.iso.datetime(),
});

export const idSchema = z.object({
  id: z.uuid()
});

export const ProductsResponseSchema = z.array(ProductSchema);
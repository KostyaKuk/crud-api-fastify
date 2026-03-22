import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1).max(100),
  price: z.number().positive(),
  description: z.string(),
  category: z.string(),
  inStock: z.boolean(),
  createdAt: z.iso.datetime(),
});

export const CreateProductSchema = z.object({
  name: z.string().min(1).max(100),
  price: z.number().positive(),
  description: z.string(),
  category: z.string(),
  inStock: z.boolean(),
});

export const idSchema = z.object({
  id: z.uuid()
});

export const ProductsResponseSchema = z.array(ProductSchema);
export type CreateProduct = z.infer<typeof CreateProductSchema>;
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

export const CreateProductSchema = z.object({
  name: z.string().min(1).max(100),
  price: z.number().positive(),
  description: z.string().optional().default(''),
  category: z.string().optional().default(''),
  inStock: z.boolean().optional().default(true),
});

export const idSchema = z.object({
  id: z.uuid()
});

export const ProductsResponseSchema = z.array(ProductSchema);
export type CreateProduct = z.infer<typeof CreateProductSchema>;
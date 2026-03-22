import Fastify from 'fastify';
import { config } from './config';
import { products } from './data/products';
import {
  ProductSchema,
  idSchema,
  ProductsResponseSchema,
  CreateProductSchema,
} from './schemas/product.schema';
import { randomUUID } from 'node:crypto';

export const buildFastify = () => {
  const fastify = Fastify({
    logger: config.isDev,
  });

  fastify.get('/api/products', async (request, reply) => {
    const validatedProducts = ProductsResponseSchema.parse(products);
    return reply.send(validatedProducts);
  });

  fastify.get('/api/products/:id', async (request, reply) => {
    const { id } = idSchema.parse(request.params);
    const product = products.find((p) => p.id === id);

    if (!product) {
      return reply.status(404).send({ message: 'Item not find' });
    }

    const validatedProduct = ProductSchema.parse(product);
    return reply.send(validatedProduct);
  });

  fastify.post('/api/products', async (request, reply) => {
    const body = request.body;
    const productData = CreateProductSchema.parse(body);

    const newProduct = {
      id: randomUUID(),
      ...productData,
      createdAt: new Date().toISOString(),
    };

    products.push(newProduct);

    return reply.status(201).send(newProduct);
  });

  fastify.delete('/api/products/:id', async (request, reply) => {
    const { id } = idSchema.parse(request.params);

    const productIndex = products.findIndex((p) => p.id === id);

    if (productIndex === -1) {
      return reply.status(404).send({ message: 'Item not find' });
    }

    products.splice(productIndex, 1);

    return reply.status(204).send();
  });

  fastify.put('/api/products/:id', async (request, reply) => {
    const { id } = idSchema.parse(request.params);
    const body = request.body;

    const productIndex = products.findIndex((p) => p.id === id);

    if (productIndex === -1) {
      return reply.status(404).send({ message: 'Item not find' });
    }

    const productData = CreateProductSchema.parse(body);

    const updatedProduct = {
      ...products[productIndex],
      ...productData,
      id: products[productIndex].id,
      createdAt: products[productIndex].createdAt,
    };

    products[productIndex] = updatedProduct;

    const validatedProduct = ProductSchema.parse(updatedProduct);
    return reply.status(200).send(validatedProduct);
  });

  fastify.setNotFoundHandler(async (request, reply) => {
    return reply.status(404).send({
      message: 'Route not found, Error 404',
      path: request.url,
    });
  });

  fastify.setErrorHandler(async (error, request, reply) => {
    fastify.log.error(error);

    return reply.status(500).send({
      message: 'Internal server error',
      error: config.isDev ? (error as Error).message : undefined,
    });
  });

  return fastify;
};

export { products };

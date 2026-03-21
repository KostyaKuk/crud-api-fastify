import Fastify from 'fastify';
import { config } from './config';
import { products } from './data/products';
import { ProductSchema, idSchema, ProductsResponseSchema } from './schemas/product.schema';

const fastify = Fastify({
  logger: config.isDev
});

fastify.get('/api/products', async (request, reply) => {
  const validatedProducts = ProductsResponseSchema.parse(products);
  return reply.send(validatedProducts);
});

fastify.get('/api/products/:id', async (request, reply) => {
  const { id } = idSchema.parse(request.params);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return reply.status(404).send({ message: 'Item not find' });
  }
  
  const validatedProduct = ProductSchema.parse(product);
  return reply.send(validatedProduct);
});


const start = async () => {
  await fastify.listen({ port: config.port, host: '0.0.0.0' });
  console.log(`Server running on http://localhost:${config.port}`);
};

start();
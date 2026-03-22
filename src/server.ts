import { buildFastify } from './app';
import { config } from './config';

const start = async () => {
  const fastify = buildFastify();
  await fastify.listen({ port: config.port, host: '0.0.0.0' });
  console.log(`Server running on http://localhost:${config.port}`);
};

start();
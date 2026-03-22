import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { buildFastify, products } from '../src/app';

describe('CRUD API Tests', () => {
  let app: ReturnType<typeof buildFastify>;
  let createdProductId: string;
  
  beforeAll(async () => {
    app = buildFastify();
    await app.ready();
    products.length = 0;
  });
  
  afterAll(async () => {
    await app.close();
  });
  
  it('POST /api/products - should create product', async () => {
    const newProduct = {
      name: 'Test Book',
      price: 29.99,
      description: 'Test description',
      category: 'testCategort',
      inStock: true
    };
    
    const response = await request(app.server)
      .post('/api/products')
      .send(newProduct)
      .expect(201);
    
    expect(response.body).toMatchObject(newProduct);
    createdProductId = response.body.id;
  });
  
  it('GET /api/products/:id - should get product by id', async () => {
    const response = await request(app.server)
      .get(`/api/products/${createdProductId}`)
      .expect(200);
    
    expect(response.body.id).toBe(createdProductId);
  });
  
  it('DELETE /api/products/:id - should delete product', async () => {
    await request(app.server)
      .delete(`/api/products/${createdProductId}`)
      .expect(204);
    
    await request(app.server)
      .get(`/api/products/${createdProductId}`)
      .expect(404);
  });
});
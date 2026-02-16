const request = require('supertest');
const app = require('../../src/app');
const { resetItems } = require('../../src/controllers/itemsController');

beforeEach(() => {
  resetItems();
});

describe('Items API', () => {
  describe('GET /items', () => {
    it('should return empty array initially', async () => {
      const res = await request(app).get('/items');
      expect(res.status).toBe(200);
      expect(res.body).toEqual([]);
    });
  });

  describe('POST /items', () => {
    it('should create an item', async () => {
      const res = await request(app)
        .post('/items')
        .send({ name: 'Test Item' });
      expect(res.status).toBe(201);
      expect(res.body).toEqual({ id: 1, name: 'Test Item' });
    });

    it('should return 400 if name is missing', async () => {
      const res = await request(app)
        .post('/items')
        .send({});
      expect(res.status).toBe(400);
      expect(res.body.error).toBe('Name is required');
    });
  });

  describe('GET /items/:id', () => {
    it('should return an item by id', async () => {
      await request(app).post('/items').send({ name: 'Item 1' });
      const res = await request(app).get('/items/1');
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ id: 1, name: 'Item 1' });
    });

    it('should return 404 for non-existent item', async () => {
      const res = await request(app).get('/items/999');
      expect(res.status).toBe(404);
      expect(res.body.error).toBe('Item not found');
    });
  });

  describe('DELETE /items/:id', () => {
    it('should delete an item', async () => {
      await request(app).post('/items').send({ name: 'Item 1' });
      const res = await request(app).delete('/items/1');
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ id: 1, name: 'Item 1' });

      const getRes = await request(app).get('/items/1');
      expect(getRes.status).toBe(404);
    });

    it('should return 404 for non-existent item', async () => {
      const res = await request(app).delete('/items/999');
      expect(res.status).toBe(404);
    });
  });

  describe('404 handling', () => {
    it('should return 404 for unknown routes', async () => {
      const res = await request(app).get('/unknown');
      expect(res.status).toBe(404);
      expect(res.body.error).toBe('Not Found');
    });
  });
});

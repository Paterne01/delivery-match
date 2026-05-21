const request = require('supertest');
const app = require('./server');

describe('API Tests', () => {
  it('GET /health', async () => {
    await request(app).get('/health').expect(200);
  });
  it('GET /api/deliverers', async () => {
    await request(app).get('/api/deliverers').expect(200);
  });
  it('POST /api/order', async () => {
    await request(app).post('/api/order').expect(200);
  });
});
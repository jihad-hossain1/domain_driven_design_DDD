import request from 'supertest';
import app from '../app.js';
import { db, pool } from '../infra/database/drizzle/index.js';
import { users } from '../infra/database/drizzle/schemas/users.js';

describe('User API', () => {
  const randomId = Math.random().toString(36).substring(7);
  const testEmail = `test-${randomId}@example.com`;

  beforeAll(async () => {
    // Optional: cleanup before tests
  });

  afterAll(async () => {
      await pool.end(); 
  });

  it('should sign up a new user', async () => {
    const res = await request(app)
      .post('/api/v1/users')
      .send({
        email: testEmail,
        password: 'password123'
      });
    
    if (res.status !== 201) {
        throw new Error(`Signup Failed: ${JSON.stringify(res.body)}`);
    }
    expect(res.status).toBe(201);
  });

  it('should login with valid credentials', async () => {
    const res = await request(app)
      .post('/api/v1/users/login')
      .send({
        email: testEmail,
        password: 'password123'
      });
    
    if (res.status !== 200) {
        throw new Error(`Login Failed: ${JSON.stringify(res.body)}`);
    }

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should fail login with invalid credentials', async () => {
    const res = await request(app)
      .post('/api/v1/users/login')
      .send({
        email: testEmail,
        password: 'wrongpassword'
      });

    expect(res.status).toBe(400);
  });
});

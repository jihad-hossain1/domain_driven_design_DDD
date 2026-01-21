
import request from 'supertest';
import app from '../app';
import { db, pool } from '../infra/database/drizzle';
import { users } from '../infra/database/drizzle/schemas/users';
import { sql } from 'drizzle-orm';

describe('User API', () => {
  const randomId = Math.random().toString(36).substring(7);
  const testEmail = `test-${randomId}@example.com`;

  beforeAll(async () => {
    // Optional: cleanup before tests
    // await db.delete(users);
  });

  afterAll(async () => {
      // Close pool if necessary or just let Jest finish
      await pool.end(); 
  });

  it('should sign up a new user', async () => {
    const res = await request(app)
      // .post('/api/v1/users/signup') -> Changed to root
      .post('/api/v1/users')
      .send({
        email: testEmail,
        password: 'password123'
      });
    
    if (res.status !== 201) {
        throw new Error(`Signup Failed: ${JSON.stringify(res.body)}`);
    }
    expect(res.status).toBe(201);
    // Expecting void or success message usually, depending on controller implementation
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
    // expect(res.body).toHaveProperty('refreshToken'); // Not implemented in controller yet
  });

  it('should fail login with invalid credentials', async () => {
    const res = await request(app)
      .post('/api/v1/users/login')
      .send({
        email: testEmail,
        password: 'wrongpassword'
      });

    expect(res.status).toBe(400); // Controller returns 400 for invalid credentials
  });
});

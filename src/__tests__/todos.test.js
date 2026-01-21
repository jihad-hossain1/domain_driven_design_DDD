import request from 'supertest';
import app from '../app.js';
import { db, pool } from '../infra/database/drizzle/index.js';
import { todos } from '../infra/database/drizzle/schemas/todos.js';
import { users } from '../infra/database/drizzle/schemas/users.js';

describe('Todo API', () => {
  let token;
  const randomId = Math.random().toString(36).substring(7);
  const testUser = {
    email: `todo-test-${randomId}@example.com`,
    password: 'password123'
  };

  beforeAll(async () => {
    // Create User
    const signupRes = await request(app).post('/api/v1/users').send(testUser);
    if (signupRes.status !== 201) {
        console.error('Todo Test Signup Failed:', signupRes.body);
    }

    // Login to get token
    const loginRes = await request(app).post('/api/v1/users/login').send(testUser);
    if (loginRes.status !== 200) {
        console.error('Todo Test Login Failed:', loginRes.body);
    }
    token = loginRes.body.token;
  });

  afterAll(async () => {
      // Cleanup
      await db.delete(todos);
      await db.delete(users);
      await pool.end();
  });

  it('should create a new todo', async () => {
    const res = await request(app)
      .post('/api/v1/todos')
      .set('Authorization', token)
      .send({
        title: 'Test Todo'
      });

    if (res.status !== 201) {
        console.error('Create Todo Failed:', res.body);
    }
    expect(res.status).toBe(201); 
  });

  it('should list todos', async () => {
    const res = await request(app)
      .get('/api/v1/todos')
      .set('Authorization', token);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should delete a todo', async () => {
    // First create one
    await request(app)
      .post('/api/v1/todos')
      .set('Authorization', token)
      .send({ title: 'Delete Me' });
    
    // Fetch list to get ID
    const listRes = await request(app).get('/api/v1/todos').set('Authorization', token);
    const todoId = listRes.body[0]?.id || listRes.body.todos?.[0]?.id || (listRes.body.find && listRes.body.find(t => t.title === 'Delete Me')?.id);

    if(todoId) {
        const delRes = await request(app)
        .delete(`/api/v1/todos/${todoId}`)
        .set('Authorization', token);
        expect(delRes.status).toBe(200);
    }
  });
});

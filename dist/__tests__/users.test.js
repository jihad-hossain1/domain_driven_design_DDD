"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const drizzle_1 = require("../infra/database/drizzle");
describe('User API', () => {
    const randomId = Math.random().toString(36).substring(7);
    const testEmail = `test-${randomId}@example.com`;
    beforeAll(async () => {
        // Optional: cleanup before tests
        // await db.delete(users);
    });
    afterAll(async () => {
        // Close pool if necessary or just let Jest finish
        await drizzle_1.pool.end();
    });
    it('should sign up a new user', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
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
        const res = await (0, supertest_1.default)(app_1.default)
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
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/api/v1/users/login')
            .send({
            email: testEmail,
            password: 'wrongpassword'
        });
        expect(res.status).toBe(400); // Controller returns 400 for invalid credentials
    });
});

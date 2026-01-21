"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqlUserRepository = void 0;
const UserMap_1 = require("../../../../modules/users/mappers/UserMap");
const drizzle_1 = require("../../../../infra/database/drizzle");
const schema_1 = require("../../../../infra/database/drizzle/schema");
const drizzle_orm_1 = require("drizzle-orm");
class SqlUserRepository {
    async exists(email) {
        const result = await drizzle_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.email, email.value));
        return result.length > 0;
    }
    async getUserByEmail(email) {
        const result = await drizzle_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.email, email.value));
        if (result.length === 0)
            return null;
        // Mapper expects { user_id, email, password }
        return UserMap_1.UserMap.toDomain({
            user_id: result[0].userId,
            email: result[0].email,
            password: result[0].password
        });
    }
    async save(user) {
        const rawUser = await UserMap_1.UserMap.toPersistence(user);
        const exists = await this.exists(user.email);
        if (exists) {
            // Drizzle update logic
            await drizzle_1.db.update(schema_1.users)
                .set({
                email: rawUser.email,
                password: rawUser.password
            })
                .where((0, drizzle_orm_1.eq)(schema_1.users.userId, rawUser.user_id));
        }
        else {
            await drizzle_1.db.insert(schema_1.users).values({
                userId: rawUser.user_id,
                email: rawUser.email,
                password: rawUser.password
            });
        }
    }
}
exports.SqlUserRepository = SqlUserRepository;

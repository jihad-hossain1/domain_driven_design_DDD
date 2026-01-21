import { UserMap } from "../../mappers/UserMap.js";
import { db } from "../../../../infra/database/drizzle/index.js";
import { users } from "../../../../infra/database/drizzle/schema.js";
import { eq } from "drizzle-orm";

export class SqlUserRepository {
  
  async exists(email) {
    const result = await db.select().from(users).where(eq(users.email, email.value));
    return result.length > 0;
  }

  async getUserByEmail(email) {
    const result = await db.select().from(users).where(eq(users.email, email.value));
    if (result.length === 0) return null;
    
    // Mapper expects { user_id, email, password }
    return UserMap.toDomain({
        user_id: result[0].userId,
        email: result[0].email,
        password: result[0].password
    });
  }

  async save(user) {
    const rawUser = await UserMap.toPersistence(user);
    const exists = await this.exists(user.email);

    if (exists) {
        // Drizzle update logic
        await db.update(users)
            .set({ 
                email: rawUser.email, 
                password: rawUser.password 
            })
            .where(eq(users.userId, rawUser.user_id));
    } else {
        await db.insert(users).values({
            userId: rawUser.user_id,
            email: rawUser.email,
            password: rawUser.password
        });
    }
  }
}

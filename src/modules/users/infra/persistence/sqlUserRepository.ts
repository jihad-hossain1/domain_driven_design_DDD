
import { IUserRepository } from "@src/modules/users/repos/userRepo";
import { User } from "@src/modules/users/domain/user";
import { UserEmail } from "@src/modules/users/domain/userEmail";
import { UserMap } from "@src/modules/users/mappers/UserMap";
import { db } from "@src/infra/database/drizzle";
import { users } from "@src/infra/database/drizzle/schema";
import { eq } from "drizzle-orm";

export class SqlUserRepository implements IUserRepository {
  
  async exists(email: UserEmail): Promise<boolean> {
    const result = await db.select().from(users).where(eq(users.email, email.value));
    return result.length > 0;
  }

  async getUserByEmail(email: UserEmail): Promise<User | null> {
    const result = await db.select().from(users).where(eq(users.email, email.value));
    if (result.length === 0) return null;
    
    // Mapper expects { user_id, email, password }
    return UserMap.toDomain({
        user_id: result[0].userId,
        email: result[0].email,
        password: result[0].password
    });
  }

  async save(user: User): Promise<void> {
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

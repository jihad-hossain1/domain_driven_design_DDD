
import { User } from "@src/modules/users/domain/user";
import { UserEmail } from "@src/modules/users/domain/userEmail";

export interface IUserRepository {
  exists(email: UserEmail): Promise<boolean>;
  getUserByEmail(email: UserEmail): Promise<User | null>;
  save(user: User): Promise<void>;
}

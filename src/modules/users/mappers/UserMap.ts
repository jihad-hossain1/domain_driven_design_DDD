
import { User } from "@src/modules/users/domain/user";
import { UserEmail } from "@src/modules/users/domain/userEmail";
import { UserPassword } from "@src/modules/users/domain/userPassword";

export class UserMap {
  public static async toPersistence(user: User): Promise<any> {
    const password = await user.password.getHashedValue();
    return {
      user_id: user.id,
      email: user.email.value,
      password: password,
    }
  }

  public static toDomain(raw: any): User | null {
    const userEmailOrError = UserEmail.create(raw.email);
    const userPasswordOrError = UserPassword.create({ value: raw.password, hashed: true });

    if (userEmailOrError.isFailure || userPasswordOrError.isFailure) {
        console.error("UserMap: Data corruption");
        return null;
    }

    const userOrError = User.create({
      email: userEmailOrError.getValue(),
      password: userPasswordOrError.getValue(),
    }, raw.user_id);

    return userOrError.isSuccess ? userOrError.getValue() : null;
  }
}

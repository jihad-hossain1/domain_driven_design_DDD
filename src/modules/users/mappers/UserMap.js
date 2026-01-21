import { User } from "../domain/user.js";
import { UserEmail } from "../domain/userEmail.js";
import { UserPassword } from "../domain/userPassword.js";

export class UserMap {
  static async toPersistence(user) {
    const password = await user.password.getHashedValue();
    return {
      user_id: user.id,
      email: user.email.value,
      password: password,
    }
  }

  static toDomain(raw) {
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

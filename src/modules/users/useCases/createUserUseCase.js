import { Result } from "../../../shared/core/Result.js";
import { UserEmail } from "../domain/userEmail.js";
import { UserPassword } from "../domain/userPassword.js";
import { User } from "../domain/user.js";

export class CreateUserUseCase {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async execute(request) {
    const emailOrError = UserEmail.create(request.email);
    const passwordOrError = UserPassword.create({ value: request.password, hashed: false });

    const combinedPropsResult = Result.combine([emailOrError, passwordOrError]);
    if (combinedPropsResult.isFailure) {
      return Result.fail(combinedPropsResult.error);
    }

    const email = emailOrError.getValue();
    const password = passwordOrError.getValue();

    try {
      const userAlreadyExists = await this.userRepo.exists(email);
      if (userAlreadyExists) {
        return Result.fail(`User with email ${email.value} already exists`);
      }

      const userOrError = User.create({ email, password });
      if (userOrError.isFailure) {
        return Result.fail(userOrError.error);
      }

      const user = userOrError.getValue();
      await this.userRepo.save(user);

      return Result.ok(user);
    } catch (err) {
      return Result.fail(err);
    }
  }
}

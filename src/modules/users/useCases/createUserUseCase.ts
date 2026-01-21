
import { CreateUserDTO } from "@src/modules/users/dtos/createUserDTO";
import { UseCase } from "@src/shared/core/UseCase";
import { Result } from "@src/shared/core/Result";
import { UserEmail } from "@src/modules/users/domain/userEmail";
import { UserPassword } from "@src/modules/users/domain/userPassword";
import { User } from "@src/modules/users/domain/user";
import { IUserRepository } from "@src/modules/users/repos/userRepo";
import { AppError } from "@src/shared/core/AppError";

type Response = Result<User | AppError.UnexpectedError | string>;

export class CreateUserUseCase implements UseCase<CreateUserDTO, Promise<Response>> {
  private userRepo: IUserRepository;

  constructor(userRepo: IUserRepository) {
    this.userRepo = userRepo;
  }

  async execute(request: CreateUserDTO): Promise<Response> {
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

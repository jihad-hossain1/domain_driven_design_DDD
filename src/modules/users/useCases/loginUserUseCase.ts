
import { UseCase } from "@src/shared/core/UseCase";
import { CreateUserDTO as LoginUserDTO } from "@src/modules/users/dtos/createUserDTO"; // Reusing DTO structure
import { Result } from "@src/shared/core/Result";
import { AppError } from "@src/shared/core/AppError";
import { IUserRepository } from "@src/modules/users/repos/userRepo";
import { IAuthService } from "@src/modules/users/services/authService";
import { UserEmail } from "@src/modules/users/domain/userEmail";
import { UserPassword } from "@src/modules/users/domain/userPassword";

interface LoginDTOResponse {
  accessToken: string;
  refreshToken: string;
}

type Response = Result<LoginDTOResponse | AppError.UnexpectedError | string>;

export class LoginUserUseCase implements UseCase<LoginUserDTO, Promise<Response>> {
  private userRepo: IUserRepository;
  private authService: IAuthService;

  constructor(userRepo: IUserRepository, authService: IAuthService) {
    this.userRepo = userRepo;
    this.authService = authService;
  }

  async execute(request: LoginUserDTO): Promise<Response> {
    const emailOrError = UserEmail.create(request.email);
    const passwordOrError = UserPassword.create({ value: request.password, hashed: false });

    if (emailOrError.isFailure || passwordOrError.isFailure) {
        return Result.fail("Invalid email or password format");
    }

    const email = emailOrError.getValue();
    const password = passwordOrError.getValue();

    try {
      const user = await this.userRepo.getUserByEmail(email);
      if (!user) {
        return Result.fail("User doesn't exist");
      }

      const passwordValid = await user.password.comparePassword(password.props.value);
      if (!passwordValid) {
        return Result.fail("Invalid password");
      }

      const accessToken = this.authService.signJWT({ 
        userId: user.id,
        email: user.email.value 
      });

      return Result.ok({
        accessToken,
        refreshToken: ""
      });

    } catch (err) {
      return Result.fail(err);
    }
  }
}

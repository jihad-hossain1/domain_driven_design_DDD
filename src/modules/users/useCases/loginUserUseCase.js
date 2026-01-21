import { Result } from "../../../shared/core/Result.js";
import { UserEmail } from "../domain/userEmail.js";
import { UserPassword } from "../domain/userPassword.js";

export class LoginUserUseCase {
  constructor(userRepo, authService) {
    this.userRepo = userRepo;
    this.authService = authService;
  }

  async execute(request) {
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

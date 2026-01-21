
import { SqlUserRepository } from "@src/modules/users/infra/persistence/sqlUserRepository";
import { CreateUserUseCase } from "@src/modules/users/useCases/createUserUseCase";
import { CreateUserController } from "@src/modules/users/useCases/createUserController";
import { LoginUserUseCase } from "@src/modules/users/useCases/loginUserUseCase";
import { LoginUserController } from "@src/modules/users/useCases/loginUserController";
import { AuthService } from "@src/modules/users/services/authService";

const authService = new AuthService();
const userRepo = new SqlUserRepository();

const createUserUseCase = new CreateUserUseCase(userRepo);
const loginUserUseCase = new LoginUserUseCase(userRepo, authService);

const createUserController = new CreateUserController(createUserUseCase);
const loginUserController = new LoginUserController(loginUserUseCase);

export {
  createUserController,
  loginUserController
}

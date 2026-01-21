import { SqlUserRepository } from "../infra/persistence/sqlUserRepository.js";
import { CreateUserUseCase } from "./createUserUseCase.js";
import { CreateUserController } from "./createUserController.js";
import { LoginUserUseCase } from "./loginUserUseCase.js";
import { LoginUserController } from "./loginUserController.js";
import { AuthService } from "../services/authService.js";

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

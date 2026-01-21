"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserUseCase = void 0;
const Result_1 = require("../../../shared/core/Result");
const userEmail_1 = require("../../../modules/users/domain/userEmail");
const userPassword_1 = require("../../../modules/users/domain/userPassword");
const user_1 = require("../../../modules/users/domain/user");
class CreateUserUseCase {
    userRepo;
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async execute(request) {
        const emailOrError = userEmail_1.UserEmail.create(request.email);
        const passwordOrError = userPassword_1.UserPassword.create({ value: request.password, hashed: false });
        const combinedPropsResult = Result_1.Result.combine([emailOrError, passwordOrError]);
        if (combinedPropsResult.isFailure) {
            return Result_1.Result.fail(combinedPropsResult.error);
        }
        const email = emailOrError.getValue();
        const password = passwordOrError.getValue();
        try {
            const userAlreadyExists = await this.userRepo.exists(email);
            if (userAlreadyExists) {
                return Result_1.Result.fail(`User with email ${email.value} already exists`);
            }
            const userOrError = user_1.User.create({ email, password });
            if (userOrError.isFailure) {
                return Result_1.Result.fail(userOrError.error);
            }
            const user = userOrError.getValue();
            await this.userRepo.save(user);
            return Result_1.Result.ok(user);
        }
        catch (err) {
            return Result_1.Result.fail(err);
        }
    }
}
exports.CreateUserUseCase = CreateUserUseCase;

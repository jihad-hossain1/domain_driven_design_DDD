"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginUserUseCase = void 0;
const Result_1 = require("../../../shared/core/Result");
const userEmail_1 = require("../../../modules/users/domain/userEmail");
const userPassword_1 = require("../../../modules/users/domain/userPassword");
class LoginUserUseCase {
    userRepo;
    authService;
    constructor(userRepo, authService) {
        this.userRepo = userRepo;
        this.authService = authService;
    }
    async execute(request) {
        const emailOrError = userEmail_1.UserEmail.create(request.email);
        const passwordOrError = userPassword_1.UserPassword.create({ value: request.password, hashed: false });
        if (emailOrError.isFailure || passwordOrError.isFailure) {
            return Result_1.Result.fail("Invalid email or password format");
        }
        const email = emailOrError.getValue();
        const password = passwordOrError.getValue();
        try {
            const user = await this.userRepo.getUserByEmail(email);
            if (!user) {
                return Result_1.Result.fail("User doesn't exist");
            }
            const passwordValid = await user.password.comparePassword(password.props.value);
            if (!passwordValid) {
                return Result_1.Result.fail("Invalid password");
            }
            const accessToken = this.authService.signJWT({
                userId: user.id,
                email: user.email.value
            });
            return Result_1.Result.ok({
                accessToken,
                refreshToken: ""
            });
        }
        catch (err) {
            return Result_1.Result.fail(err);
        }
    }
}
exports.LoginUserUseCase = LoginUserUseCase;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserMap = void 0;
const user_1 = require("../../../modules/users/domain/user");
const userEmail_1 = require("../../../modules/users/domain/userEmail");
const userPassword_1 = require("../../../modules/users/domain/userPassword");
class UserMap {
    static async toPersistence(user) {
        const password = await user.password.getHashedValue();
        return {
            user_id: user.id,
            email: user.email.value,
            password: password,
        };
    }
    static toDomain(raw) {
        const userEmailOrError = userEmail_1.UserEmail.create(raw.email);
        const userPasswordOrError = userPassword_1.UserPassword.create({ value: raw.password, hashed: true });
        if (userEmailOrError.isFailure || userPasswordOrError.isFailure) {
            console.error("UserMap: Data corruption");
            return null;
        }
        const userOrError = user_1.User.create({
            email: userEmailOrError.getValue(),
            password: userPasswordOrError.getValue(),
        }, raw.user_id);
        return userOrError.isSuccess ? userOrError.getValue() : null;
    }
}
exports.UserMap = UserMap;

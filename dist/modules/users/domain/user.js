"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const AggregateRoot_1 = require("../../../shared/core/AggregateRoot");
const Result_1 = require("../../../shared/core/Result");
const Guard_1 = require("../../../shared/core/Guard");
class User extends AggregateRoot_1.AggregateRoot {
    get email() {
        return this.props.email;
    }
    get password() {
        return this.props.password;
    }
    constructor(props, id) {
        super(props, id);
    }
    static create(props, id) {
        const guardedProps = [
            { argument: props.email, argumentName: 'email' },
            { argument: props.password, argumentName: 'password' },
        ];
        const guardResult = Guard_1.Guard.againstNullOrUndefinedBulk(guardedProps);
        if (!guardResult.succeeded) {
            return Result_1.Result.fail(guardResult.message);
        }
        const user = new User({
            ...props,
        }, id);
        return Result_1.Result.ok(user);
    }
}
exports.User = User;

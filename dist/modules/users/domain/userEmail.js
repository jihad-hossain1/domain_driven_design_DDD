"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserEmail = void 0;
const ValueObject_1 = require("../../../shared/core/ValueObject");
const Result_1 = require("../../../shared/core/Result");
const Guard_1 = require("../../../shared/core/Guard");
class UserEmail extends ValueObject_1.ValueObject {
    get value() {
        return this.props.value;
    }
    constructor(props) {
        super(props);
    }
    static create(email) {
        const guardResult = Guard_1.Guard.againstNullOrUndefined(email, 'email');
        if (!guardResult.succeeded) {
            return Result_1.Result.fail(guardResult.message);
        }
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        if (!re.test(email)) {
            return Result_1.Result.fail('Invalid email address format.');
        }
        return Result_1.Result.ok(new UserEmail({ value: email }));
    }
}
exports.UserEmail = UserEmail;

"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserPassword = void 0;
const ValueObject_1 = require("../../../shared/core/ValueObject");
const Result_1 = require("../../../shared/core/Result");
const Guard_1 = require("../../../shared/core/Guard");
const bcrypt = __importStar(require("bcrypt"));
class UserPassword extends ValueObject_1.ValueObject {
    get value() {
        return this.props.value;
    }
    async comparePassword(plainTextPassword) {
        if (this.props.hashed) {
            return await bcrypt.compare(plainTextPassword, this.props.value);
        }
        return this.props.value === plainTextPassword;
    }
    getHashedValue() {
        if (this.props.hashed) {
            return Promise.resolve(this.props.value);
        }
        else {
            return bcrypt.hash(this.props.value, 10);
        }
    }
    constructor(props) {
        super(props);
    }
    static create(props) {
        const propsResult = Guard_1.Guard.againstNullOrUndefined(props.value, 'password');
        if (!propsResult.succeeded) {
            return Result_1.Result.fail(propsResult.message);
        }
        if (!props.hashed) {
            if (props.value.length < 6) {
                return Result_1.Result.fail("Password is too short. Must be > 6 chars");
            }
        }
        return Result_1.Result.ok(new UserPassword({
            value: props.value,
            hashed: props.hashed,
        }));
    }
}
exports.UserPassword = UserPassword;

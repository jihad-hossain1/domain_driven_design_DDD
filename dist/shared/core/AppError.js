"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
const Result_1 = require("../../shared/core/Result");
var AppError;
(function (AppError) {
    class UnexpectedError extends Result_1.Result {
        constructor(err) {
            super(false, {
                message: `An unexpected error occurred.`,
                error: err
            });
            console.log(`[AppError]: An unexpected error occurred`);
            console.error(err);
        }
        static create(err) {
            return new UnexpectedError(err);
        }
    }
    AppError.UnexpectedError = UnexpectedError;
})(AppError || (exports.AppError = AppError = {}));

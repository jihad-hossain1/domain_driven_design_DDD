import { Result } from "./Result.js";

export class UnexpectedError extends Result {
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

export const AppError = {
  UnexpectedError
};

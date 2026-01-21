import { AggregateRoot } from "../../../shared/core/AggregateRoot.js";
import { Result } from "../../../shared/core/Result.js";
import { UserEmail } from "./userEmail.js";
import { UserPassword } from "./userPassword.js";
import { Guard } from "../../../shared/core/Guard.js";

export class User extends AggregateRoot {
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

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if (!guardResult.succeeded) {
      return Result.fail(guardResult.message);
    }

    const user = new User({
      ...props,
    }, id);

    return Result.ok(user);
  }
}

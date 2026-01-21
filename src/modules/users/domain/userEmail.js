import { ValueObject } from "../../../shared/core/ValueObject.js";
import { Result } from "../../../shared/core/Result.js";
import { Guard } from "../../../shared/core/Guard.js";

export class UserEmail extends ValueObject {
  get value() {
    return this.props.value;
  }

  constructor(props) {
    super(props);
  }

  static create(email) {
    const guardResult = Guard.againstNullOrUndefined(email, 'email');
    if (!guardResult.succeeded) {
      return Result.fail(guardResult.message);
    }

    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!re.test(email)) {
      return Result.fail('Invalid email address format.');
    }

    return Result.ok(new UserEmail({ value: email }));
  }
}

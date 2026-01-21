import { ValueObject } from "../../../shared/core/ValueObject.js";
import { Result } from "../../../shared/core/Result.js";
import { Guard } from "../../../shared/core/Guard.js";
import bcrypt from 'bcrypt';

export class UserPassword extends ValueObject {
  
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
    } else {
      return bcrypt.hash(this.props.value, 10);
    }
  }

  constructor(props) {
    super(props);
  }

  static create(props) {
    const propsResult = Guard.againstNullOrUndefined(props.value, 'password');
    if (!propsResult.succeeded) {
      return Result.fail(propsResult.message);
    }

    if (!props.hashed) {
      if (props.value.length < 6) {
        return Result.fail("Password is too short. Must be > 6 chars");
      }
    }

    return Result.ok(new UserPassword({
      value: props.value,
      hashed: props.hashed,
    }));
  }
}

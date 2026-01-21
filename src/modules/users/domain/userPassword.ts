
import { ValueObject } from "@src/shared/core/ValueObject";
import { Result } from "@src/shared/core/Result";
import { Guard } from "@src/shared/core/Guard";
import * as bcrypt from 'bcrypt';

export interface UserPasswordProps {
  value: string;
  hashed: boolean;
}

export class UserPassword extends ValueObject<UserPasswordProps> {
  
  get value(): string {
    return this.props.value;
  }

  public async comparePassword(plainTextPassword: string): Promise<boolean> {
    if (this.props.hashed) {
      return await bcrypt.compare(plainTextPassword, this.props.value);
    } 
    return this.props.value === plainTextPassword;
  }

  public getHashedValue(): Promise<string> {
    if (this.props.hashed) {
      return Promise.resolve(this.props.value);
    } else {
      return bcrypt.hash(this.props.value, 10);
    }
  }

  private constructor(props: UserPasswordProps) {
    super(props);
  }

  public static create(props: UserPasswordProps): Result<UserPassword> {
    const propsResult = Guard.againstNullOrUndefined(props.value, 'password');
    if (!propsResult.succeeded) {
      return Result.fail<UserPassword>(propsResult.message);
    }

    if (!props.hashed) {
      if (props.value.length < 6) {
        return Result.fail<UserPassword>("Password is too short. Must be > 6 chars");
      }
    }

    return Result.ok<UserPassword>(new UserPassword({
      value: props.value,
      hashed: props.hashed,
    }));
  }
}

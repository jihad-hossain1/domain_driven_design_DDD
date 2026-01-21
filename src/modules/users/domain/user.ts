
import { AggregateRoot } from "@src/shared/core/AggregateRoot";
import { Result } from "@src/shared/core/Result";
import { UserEmail } from "@src/modules/users/domain/userEmail";
import { UserPassword } from "@src/modules/users/domain/userPassword";
import { Guard } from "@src/shared/core/Guard";

interface UserProps {
  email: UserEmail;
  password: UserPassword;
  username?: string; // Optional, maybe we add it
}

export class User extends AggregateRoot<UserProps> {
  get email(): UserEmail {
    return this.props.email;
  }

  get password(): UserPassword {
    return this.props.password;
  }

  private constructor(props: UserProps, id?: string) {
    super(props, id);
  }

  public static create(props: UserProps, id?: string): Result<User> {
    const guardedProps = [
      { argument: props.email, argumentName: 'email' },
      { argument: props.password, argumentName: 'password' },
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if (!guardResult.succeeded) {
      return Result.fail<User>(guardResult.message);
    }

    const user = new User({
      ...props,
    }, id);

    return Result.ok<User>(user);
  }
}

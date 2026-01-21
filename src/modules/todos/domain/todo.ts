
import { AggregateRoot } from "@src/shared/core/AggregateRoot";
import { Result } from "@src/shared/core/Result";

interface TodoProps {
  userId: string;
  title: string;
  isCompleted: boolean;
  createdAt?: Date;
}

export class Todo extends AggregateRoot<TodoProps> {
  get todoId(): any { return this._id; } // Expose Entity ID as todoId for Repo convenience, or use .id
  get userId(): string { return this.props.userId }
  get title(): string { return this.props.title }
  get isCompleted(): boolean { return this.props.isCompleted }

  private constructor(props: TodoProps, id?: string) {
    super(props, id);
  }

  public static create(props: { userId: string, title: string, isCompleted?: boolean }, id?: string): Result<Todo> {
    if (!props.userId || !props.title) {
        return Result.fail("UserId and Title are required");
    }

    const todo = new Todo({
      ...props,
      isCompleted: props.isCompleted || false
    }, id);
    return Result.ok(todo);
  }

  public markCompleted(): void {
      this.props.isCompleted = true;
  }
}

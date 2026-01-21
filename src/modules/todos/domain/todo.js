import { AggregateRoot } from "../../../shared/core/AggregateRoot.js";
import { Result } from "../../../shared/core/Result.js";

export class Todo extends AggregateRoot {
  get todoId() { return this._id; }
  get userId() { return this.props.userId }
  get title() { return this.props.title }
  get isCompleted() { return this.props.isCompleted }

  constructor(props, id) {
    super(props, id);
  }

  static create(props, id) {
    if (!props.userId || !props.title) {
        return Result.fail("UserId and Title are required");
    }

    const todo = new Todo({
      ...props,
      isCompleted: props.isCompleted || false
    }, id);
    return Result.ok(todo);
  }

  markCompleted() {
      this.props.isCompleted = true;
  }
}

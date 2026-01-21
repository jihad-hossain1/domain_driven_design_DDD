import { Todo } from "../domain/todo.js";

export class TodoMap {
  static toPersistence(todo) {
    return {
      todo_id: todo.id,
      user_id: todo.userId,
      title: todo.title,
      is_completed: todo.isCompleted ? 1 : 0
    }
  }

  static toDomain(raw) {
    const todoOrError = Todo.create({
      userId: raw.user_id,
      title: raw.title,
      isCompleted: raw.is_completed === 1 
    }, raw.todo_id);

    return todoOrError.isSuccess ? todoOrError.getValue() : null;
  }
}

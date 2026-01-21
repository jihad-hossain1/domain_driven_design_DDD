
import { Todo } from "@src/modules/todos/domain/todo";

export class TodoMap {
  public static toPersistence(todo: Todo): any {
    return {
      todo_id: todo.id,
      user_id: todo.userId,
      title: todo.title,
      is_completed: todo.isCompleted ? 1 : 0
    }
  }

  public static toDomain(raw: any): Todo {
    const todoOrError = Todo.create({
      userId: raw.user_id,
      title: raw.title,
      isCompleted: raw.is_completed === 1 // Convert 1/0 to boolean
    }, raw.todo_id);

    return todoOrError.isSuccess ? todoOrError.getValue() : (null as any);
  }
}

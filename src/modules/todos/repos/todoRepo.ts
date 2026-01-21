
import { Todo } from "@src/modules/todos/domain/todo";

export interface ITodoRepository {
  exists(todoId: string): Promise<boolean>;
  save(todo: Todo): Promise<void>;
  findTodosByUserId(userId: string): Promise<Todo[]>;
  delete(todoId: string): Promise<void>;
}

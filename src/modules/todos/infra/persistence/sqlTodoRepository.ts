
import { ITodoRepository } from "@src/modules/todos/repos/todoRepo";
import { Todo } from "@src/modules/todos/domain/todo";
import { TodoMap } from "@src/modules/todos/mappers/TodoMap";
import { db } from "@src/infra/database/drizzle";
import { todos } from "@src/infra/database/drizzle/schema";
import { eq } from "drizzle-orm";

export class SqlTodoRepository implements ITodoRepository {
  
  async exists(todoId: string): Promise<boolean> {
    const result = await db.select().from(todos).where(eq(todos.todoId, todoId));
    return result.length > 0;
  }

  async save(todo: Todo): Promise<void> {
    const rawTodo = TodoMap.toPersistence(todo);
    const exists = await this.exists(todo.todoId);

    if (exists) {
      // Drizzle doesn't support 'ON DUPLICATE KEY UPDATE' natively in all drivers seamlessly for simple updates,
      // explicit update is clearer here although 'insert ... onDuplicateKeyUpdate' is available in mysql-core.
      await db.update(todos)
        .set({
            title: rawTodo.title,
            isCompleted: rawTodo.is_completed, 
            userId: rawTodo.user_id,
            // updated_at will be handled by DB default or explicit set if needed
        })
        .where(eq(todos.todoId, rawTodo.todo_id));
    } else {
      await db.insert(todos).values({
        todoId: rawTodo.todo_id,
        userId: rawTodo.user_id,
        title: rawTodo.title,
        isCompleted: rawTodo.is_completed
      });
    }
  }

  async findTodosByUserId(userId: string): Promise<Todo[]> {
    const rows = await db.select().from(todos).where(eq(todos.userId, userId));
    // Mapper expects { todo_id, user_id, title, is_completed }
    return rows.map(row => TodoMap.toDomain({
        todo_id: row.todoId,
        user_id: row.userId,
        title: row.title,
        is_completed: row.isCompleted
    }));
  }

  async delete(todoId: string): Promise<void> {
     await db.delete(todos).where(eq(todos.todoId, todoId));
  }
}

import { TodoMap } from "../../mappers/TodoMap.js";
import { db } from "../../../../infra/database/drizzle/index.js";
import { todos } from "../../../../infra/database/drizzle/schema.js";
import { eq } from "drizzle-orm";

export class SqlTodoRepository {
  
  async exists(todoId) {
    const result = await db.select().from(todos).where(eq(todos.todoId, todoId));
    return result.length > 0;
  }

  async save(todo) {
    const rawTodo = TodoMap.toPersistence(todo);
    const exists = await this.exists(todo.todoId);

    if (exists) {
      await db.update(todos)
        .set({
            title: rawTodo.title,
            isCompleted: rawTodo.is_completed, 
            userId: rawTodo.user_id,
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

  async findTodosByUserId(userId) {
    const rows = await db.select().from(todos).where(eq(todos.userId, userId));
    return rows.map(row => TodoMap.toDomain({
        todo_id: row.todoId,
        user_id: row.userId,
        title: row.title,
        is_completed: row.isCompleted
    }));
  }

  async delete(todoId) {
     await db.delete(todos).where(eq(todos.todoId, todoId));
  }
}

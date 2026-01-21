"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqlTodoRepository = void 0;
const TodoMap_1 = require("../../../../modules/todos/mappers/TodoMap");
const drizzle_1 = require("../../../../infra/database/drizzle");
const schema_1 = require("../../../../infra/database/drizzle/schema");
const drizzle_orm_1 = require("drizzle-orm");
class SqlTodoRepository {
    async exists(todoId) {
        const result = await drizzle_1.db.select().from(schema_1.todos).where((0, drizzle_orm_1.eq)(schema_1.todos.todoId, todoId));
        return result.length > 0;
    }
    async save(todo) {
        const rawTodo = TodoMap_1.TodoMap.toPersistence(todo);
        const exists = await this.exists(todo.todoId.getStringValue());
        if (exists) {
            // Drizzle doesn't support 'ON DUPLICATE KEY UPDATE' natively in all drivers seamlessly for simple updates,
            // explicit update is clearer here although 'insert ... onDuplicateKeyUpdate' is available in mysql-core.
            await drizzle_1.db.update(schema_1.todos)
                .set({
                title: rawTodo.title,
                isCompleted: rawTodo.is_completed,
                userId: rawTodo.user_id,
                // updated_at will be handled by DB default or explicit set if needed
            })
                .where((0, drizzle_orm_1.eq)(schema_1.todos.todoId, rawTodo.todo_id));
        }
        else {
            await drizzle_1.db.insert(schema_1.todos).values({
                todoId: rawTodo.todo_id,
                userId: rawTodo.user_id,
                title: rawTodo.title,
                isCompleted: rawTodo.is_completed
            });
        }
    }
    async findTodosByUserId(userId) {
        const rows = await drizzle_1.db.select().from(schema_1.todos).where((0, drizzle_orm_1.eq)(schema_1.todos.userId, userId));
        // Mapper expects { todo_id, user_id, title, is_completed }
        return rows.map(row => TodoMap_1.TodoMap.toDomain({
            todo_id: row.todoId,
            user_id: row.userId,
            title: row.title,
            is_completed: row.isCompleted
        }));
    }
    async delete(todoId) {
        await drizzle_1.db.delete(schema_1.todos).where((0, drizzle_orm_1.eq)(schema_1.todos.todoId, todoId));
    }
}
exports.SqlTodoRepository = SqlTodoRepository;

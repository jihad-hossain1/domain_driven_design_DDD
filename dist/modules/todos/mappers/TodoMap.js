"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoMap = void 0;
const todo_1 = require("../../../modules/todos/domain/todo");
class TodoMap {
    static toPersistence(todo) {
        return {
            todo_id: todo.id,
            user_id: todo.userId,
            title: todo.title,
            is_completed: todo.isCompleted ? 1 : 0
        };
    }
    static toDomain(raw) {
        const todoOrError = todo_1.Todo.create({
            userId: raw.user_id,
            title: raw.title,
            isCompleted: raw.is_completed === 1 // Convert 1/0 to boolean
        }, raw.todo_id);
        return todoOrError.isSuccess ? todoOrError.getValue() : null;
    }
}
exports.TodoMap = TodoMap;

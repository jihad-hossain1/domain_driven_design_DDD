"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListTodosUseCase = void 0;
const Result_1 = require("../../../shared/core/Result");
class ListTodosUseCase {
    todoRepo;
    constructor(todoRepo) {
        this.todoRepo = todoRepo;
    }
    async execute(userId) {
        try {
            const todos = await this.todoRepo.findTodosByUserId(userId);
            const dtos = todos.map(t => ({
                id: t.id,
                title: t.title,
                isCompleted: t.isCompleted
            }));
            return Result_1.Result.ok(dtos);
        }
        catch (err) {
            return Result_1.Result.fail(err);
        }
    }
}
exports.ListTodosUseCase = ListTodosUseCase;

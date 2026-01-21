"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteTodoUseCase = void 0;
const Result_1 = require("../../../shared/core/Result");
class DeleteTodoUseCase {
    todoRepo;
    constructor(todoRepo) {
        this.todoRepo = todoRepo;
    }
    async execute(request) {
        try {
            // In a real app, we'd fetch first to check ownership (request.userId == todo.userId)
            // For now, simpler delete.
            await this.todoRepo.delete(request.todoId);
            return Result_1.Result.ok();
        }
        catch (err) {
            return Result_1.Result.fail(err);
        }
    }
}
exports.DeleteTodoUseCase = DeleteTodoUseCase;

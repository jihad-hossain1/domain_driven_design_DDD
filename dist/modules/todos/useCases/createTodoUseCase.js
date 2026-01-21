"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTodoUseCase = void 0;
const Result_1 = require("../../../shared/core/Result");
const todo_1 = require("../../../modules/todos/domain/todo");
class CreateTodoUseCase {
    todoRepo;
    constructor(todoRepo) {
        this.todoRepo = todoRepo;
    }
    async execute(request) {
        try {
            const todoOrError = todo_1.Todo.create({
                userId: request.userId,
                title: request.title
            });
            if (todoOrError.isFailure)
                return Result_1.Result.fail(todoOrError.error);
            await this.todoRepo.save(todoOrError.getValue());
            return Result_1.Result.ok();
        }
        catch (err) {
            return Result_1.Result.fail(err);
        }
    }
}
exports.CreateTodoUseCase = CreateTodoUseCase;

import { Result } from "../../../shared/core/Result.js";

export class DeleteTodoUseCase {
  constructor(todoRepo) {
    this.todoRepo = todoRepo;
  }

  async execute(request) {
    try {
        await this.todoRepo.delete(request.todoId);
        return Result.ok();
    } catch (err) {
      return Result.fail(err);
    }
  }
}

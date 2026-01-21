import { Result } from "../../../shared/core/Result.js";
import { Todo } from "../domain/todo.js";

export class CreateTodoUseCase {
  constructor(todoRepo) {
    this.todoRepo = todoRepo;
  }

  async execute(request) {
    try {
      const todoOrError = Todo.create({
        userId: request.userId,
        title: request.title
      });

      if (todoOrError.isFailure) return Result.fail(todoOrError.error);

      await this.todoRepo.save(todoOrError.getValue());
      return Result.ok();
    } catch (err) {
      console.error('CreateTodoUseCase Error:', err);
      return Result.fail(err instanceof Error ? err.message : String(err));
    }
  }
}

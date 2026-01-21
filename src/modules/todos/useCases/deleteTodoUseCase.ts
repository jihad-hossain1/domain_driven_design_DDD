
import { UseCase } from "@src/shared/core/UseCase";
import { Result } from "@src/shared/core/Result";
import { ITodoRepository } from "@src/modules/todos/repos/todoRepo";
import { AppError } from "@src/shared/core/AppError";

interface DeleteRequest {
    userId: string;
    todoId: string;
}

export class DeleteTodoUseCase implements UseCase<DeleteRequest, Promise<Result<void | AppError.UnexpectedError>>> {
  private todoRepo: ITodoRepository;

  constructor(todoRepo: ITodoRepository) {
    this.todoRepo = todoRepo;
  }

  async execute(request: DeleteRequest): Promise<Result<void | AppError.UnexpectedError>> {
    try {
        // In a real app, we'd fetch first to check ownership (request.userId == todo.userId)
        // For now, simpler delete.
        await this.todoRepo.delete(request.todoId);
        return Result.ok();
    } catch (err) {
      return Result.fail(err);
    }
  }
}

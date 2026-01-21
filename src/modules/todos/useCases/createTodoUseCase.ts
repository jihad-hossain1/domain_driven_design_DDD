
import { UseCase } from "@src/shared/core/UseCase";
import { CreateTodoDTO } from "@src/modules/todos/dtos/todoDTO";
import { Result } from "@src/shared/core/Result";
import { ITodoRepository } from "@src/modules/todos/repos/todoRepo";
import { Todo } from "@src/modules/todos/domain/todo";
import { AppError } from "@src/shared/core/AppError";

export class CreateTodoUseCase implements UseCase<CreateTodoDTO, Promise<Result<void | AppError.UnexpectedError>>> {
  private todoRepo: ITodoRepository;

  constructor(todoRepo: ITodoRepository) {
    this.todoRepo = todoRepo;
  }

  async execute(request: CreateTodoDTO): Promise<Result<void | AppError.UnexpectedError>> {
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
      // Ensure error is serializable
      return Result.fail(err instanceof Error ? err.message : String(err));
    }
  }
}

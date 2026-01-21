
import { UseCase } from "@src/shared/core/UseCase";
import { Result } from "@src/shared/core/Result";
import { ITodoRepository } from "@src/modules/todos/repos/todoRepo";
import { AppError } from "@src/shared/core/AppError";
import { ITodoDTO } from "@src/modules/todos/dtos/todoDTO";

export class ListTodosUseCase implements UseCase<string, Promise<Result<ITodoDTO[] | AppError.UnexpectedError>>> {
  private todoRepo: ITodoRepository;

  constructor(todoRepo: ITodoRepository) {
    this.todoRepo = todoRepo;
  }

  async execute(userId: string): Promise<Result<ITodoDTO[] | AppError.UnexpectedError>> {
    try {
      const todos = await this.todoRepo.findTodosByUserId(userId);
      const dtos: ITodoDTO[] = todos.map(t => ({
          id: t.id,
          title: t.title,
          isCompleted: t.isCompleted
      }));
      return Result.ok(dtos);
    } catch (err) {
      return Result.fail(err);
    }
  }
}

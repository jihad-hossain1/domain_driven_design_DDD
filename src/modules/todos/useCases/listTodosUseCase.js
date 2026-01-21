import { Result } from "../../../shared/core/Result.js";

export class ListTodosUseCase {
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
      return Result.ok(dtos);
    } catch (err) {
      return Result.fail(err);
    }
  }
}

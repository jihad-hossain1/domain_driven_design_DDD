
import { SqlTodoRepository } from "../infra/persistence/sqlTodoRepository";
import { CreateTodoUseCase } from "./createTodoUseCase";
import { ListTodosUseCase } from "./listTodosUseCase";
import { DeleteTodoUseCase } from "./deleteTodoUseCase";

const todoRepo = new SqlTodoRepository();

const createTodoUseCase = new CreateTodoUseCase(todoRepo);
const listTodosUseCase = new ListTodosUseCase(todoRepo);
const deleteTodoUseCase = new DeleteTodoUseCase(todoRepo);

// export class TodoControllerWithDelete {
//   private createUseCase: CreateTodoUseCase;
//   private listUseCase: ListTodosUseCase;
//   private deleteUseCase: DeleteTodoUseCase;

//   constructor(c: CreateTodoUseCase, l: ListTodosUseCase, d: DeleteTodoUseCase) {
//     this.createUseCase = c;
//     this.listUseCase = l;
//     this.deleteUseCase = d;
//   }
// }

// Re-creating the controller properly
import * as express from 'express';
import { DecodedExpressRequest } from "@src/shared/infra/http/middleware/authMiddleware";

const todoController = {
  create: async (req: express.Request, res: express.Response) => {
    const { title } = req.body;
    const userId = (req as DecodedExpressRequest).decoded.userId;
    const result = await createTodoUseCase.execute({ userId, title });
    if (result.isFailure) return res.status(400).json({ message: result.error });
    return res.status(201).send();
  },
  list: async (req: express.Request, res: express.Response) => {
    const userId = (req as DecodedExpressRequest).decoded.userId;
    const result = await listTodosUseCase.execute(userId);
    if (result.isFailure) return res.status(500).json({ message: result.error });
    return res.status(200).json(result.getValue());
  },
  delete: async (req: express.Request, res: express.Response) => {
      const id = req.params.id as string;
      const userId = (req as DecodedExpressRequest).decoded.userId;
      const result = await deleteTodoUseCase.execute({ userId, todoId: id});
      if (result.isFailure) return res.status(500).json({ message: result.error });
      return res.status(200).send();
  }
}

export { todoController };

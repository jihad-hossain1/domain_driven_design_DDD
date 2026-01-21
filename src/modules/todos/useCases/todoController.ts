
import * as express from 'express';
import { CreateTodoUseCase } from "@src/modules/todos/useCases/createTodoUseCase";
import { ListTodosUseCase } from "@src/modules/todos/useCases/listTodosUseCase";
import { DecodedExpressRequest } from "@src/shared/infra/http/middleware/authMiddleware";

export class TodoController {
  private createUseCase: CreateTodoUseCase;
  private listUseCase: ListTodosUseCase;

  constructor(createUseCase: CreateTodoUseCase, listUseCase: ListTodosUseCase) {
    this.createUseCase = createUseCase;
    this.listUseCase = listUseCase;
  }

  async create(req: express.Request, res: express.Response): Promise<any> {
    const { title } = req.body;
    const userId = (req as DecodedExpressRequest).decoded.userId;

    const result = await this.createUseCase.execute({ userId, title });
    if (result.isFailure) {
        return res.status(400).json({ message: result.error });
    }
    return res.status(201).send();
  }

  async list(req: express.Request, res: express.Response): Promise<any> {
    const userId = (req as DecodedExpressRequest).decoded.userId;
    const result = await this.listUseCase.execute(userId);
    
    if (result.isFailure) {
        return res.status(500).json({ message: result.error });
    }
    return res.status(200).json(result.getValue());
  }
}

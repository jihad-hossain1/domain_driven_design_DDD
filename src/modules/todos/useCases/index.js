import { SqlTodoRepository } from "../infra/persistence/sqlTodoRepository.js";
import { CreateTodoUseCase } from "./createTodoUseCase.js";
import { ListTodosUseCase } from "./listTodosUseCase.js";
import { DeleteTodoUseCase } from "./deleteTodoUseCase.js";

const todoRepo = new SqlTodoRepository();

const createTodoUseCase = new CreateTodoUseCase(todoRepo);
const listTodosUseCase = new ListTodosUseCase(todoRepo);
const deleteTodoUseCase = new DeleteTodoUseCase(todoRepo);

const todoController = {
  create: async (req, res) => {
    const { title } = req.body;
    const userId = req.decoded.userId;
    const result = await createTodoUseCase.execute({ userId, title });
    if (result.isFailure) return res.status(400).json({ message: result.error });
    return res.status(201).send();
  },
  list: async (req, res) => {
    const userId = req.decoded.userId;
    const result = await listTodosUseCase.execute(userId);
    if (result.isFailure) return res.status(500).json({ message: result.error });
    return res.status(200).json(result.getValue());
  },
  delete: async (req, res) => {
      const id = req.params.id;
      const userId = req.decoded.userId;
      const result = await deleteTodoUseCase.execute({ userId, todoId: id});
      if (result.isFailure) return res.status(500).json({ message: result.error });
      return res.status(200).send();
  }
}

export { todoController };

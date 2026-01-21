
import * as express from 'express';
import { todoController } from "@src/modules/todos/useCases";
import { ensureAuthenticated } from "@src/shared/infra/http/middleware/authMiddleware";

const todoRouter = express.Router();

todoRouter.use(ensureAuthenticated);

todoRouter.post('/', todoController.create);
todoRouter.get('/', todoController.list);
todoRouter.delete('/:id', todoController.delete);

export { todoRouter };

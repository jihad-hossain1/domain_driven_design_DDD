import express from 'express';
import { todoController } from "../../../useCases/index.js";
import { ensureAuthenticated } from "../../../../../shared/infra/http/middleware/authMiddleware.js";

const todoRouter = express.Router();

todoRouter.use(ensureAuthenticated);

todoRouter.post('/', todoController.create);
todoRouter.get('/', todoController.list);
todoRouter.delete('/:id', todoController.delete);

export { todoRouter };

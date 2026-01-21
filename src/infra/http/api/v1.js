import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from '../../../shared/infra/http/swagger.js';
import { userRouter } from '../../../modules/users/infra/http/routes/index.js';
import { todoRouter } from '../../../modules/todos/infra/http/routes/index.js';

const v1Router = express.Router();

v1Router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

v1Router.use('/users', userRouter);
v1Router.use('/todos', todoRouter);

export { v1Router };

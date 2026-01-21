import * as express from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from '@src/shared/infra/http/swagger';
import { userRouter } from '@src/modules/users/infra/http/routes';
import { todoRouter } from '@src/modules/todos/infra/http/routes';

const v1Router = express.Router();

v1Router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

v1Router.use('/users', userRouter);
v1Router.use('/todos', todoRouter);

export { v1Router };


import * as express from 'express';
import { createUserController, loginUserController } from "@src/modules/users/useCases";

const userRouter = express.Router();

userRouter.post('/', (req, res) => createUserController.execute(req, res));
userRouter.post('/login', (req, res) => loginUserController.execute(req, res));

export { userRouter };


import * as express from 'express';
import { CreateUserUseCase } from "@src/modules/users/useCases/createUserUseCase";
import { CreateUserDTO } from "@src/modules/users/dtos/createUserDTO";

export class CreateUserController {
  private useCase: CreateUserUseCase;

  constructor(useCase: CreateUserUseCase) {
    this.useCase = useCase;
  }

  async execute(req: express.Request, res: express.Response): Promise<any> {
    const dto: CreateUserDTO = req.body as CreateUserDTO;

    try {
      const result = await this.useCase.execute(dto);

      if (result.isFailure) {
        // Simple error handling for demo
        return res.status(400).json({ message: result.error });
      } else {
        return res.status(201).send();
      }
    } catch (err) {
      return res.status(500).json({ message: "Internal server error" });
    }
  }
}

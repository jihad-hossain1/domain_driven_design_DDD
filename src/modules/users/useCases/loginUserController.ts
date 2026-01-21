
import * as express from 'express';
import { LoginUserUseCase } from "@src/modules/users/useCases/loginUserUseCase";
import { CreateUserDTO as LoginUserDTO } from "@src/modules/users/dtos/createUserDTO";

export class LoginUserController {
  private useCase: LoginUserUseCase;

  constructor(useCase: LoginUserUseCase) {
    this.useCase = useCase;
  }

  async execute(req: express.Request, res: express.Response): Promise<any> {
    const dto: LoginUserDTO = req.body as LoginUserDTO;

    try {
      const result = await this.useCase.execute(dto);

      if (result.isFailure) {
        return res.status(400).json({ message: result.error });
      } else {
        const dto = result.getValue() as { accessToken: string };
        return res.status(200).json({
           token: dto.accessToken
        });
      }
    } catch (err) {
      return res.status(500).json({ message: "Internal server error" });
    }
  }
}

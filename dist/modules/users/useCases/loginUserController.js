"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginUserController = void 0;
class LoginUserController {
    useCase;
    constructor(useCase) {
        this.useCase = useCase;
    }
    async execute(req, res) {
        const dto = req.body;
        try {
            const result = await this.useCase.execute(dto);
            if (result.isFailure) {
                return res.status(400).json({ message: result.error });
            }
            else {
                const dto = result.getValue();
                return res.status(200).json({
                    token: dto.accessToken
                });
            }
        }
        catch (err) {
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}
exports.LoginUserController = LoginUserController;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserController = void 0;
class CreateUserController {
    useCase;
    constructor(useCase) {
        this.useCase = useCase;
    }
    async execute(req, res) {
        const dto = req.body;
        try {
            const result = await this.useCase.execute(dto);
            if (result.isFailure) {
                // Simple error handling for demo
                return res.status(400).json({ message: result.error });
            }
            else {
                return res.status(201).send();
            }
        }
        catch (err) {
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}
exports.CreateUserController = CreateUserController;

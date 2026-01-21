"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoController = void 0;
class TodoController {
    createUseCase;
    listUseCase;
    constructor(createUseCase, listUseCase) {
        this.createUseCase = createUseCase;
        this.listUseCase = listUseCase;
    }
    async create(req, res) {
        const { title } = req.body;
        const userId = req.decoded.userId;
        const result = await this.createUseCase.execute({ userId, title });
        if (result.isFailure) {
            return res.status(400).json({ message: result.error });
        }
        return res.status(201).send();
    }
    async list(req, res) {
        const userId = req.decoded.userId;
        const result = await this.listUseCase.execute(userId);
        if (result.isFailure) {
            return res.status(500).json({ message: result.error });
        }
        return res.status(200).json(result.getValue());
    }
}
exports.TodoController = TodoController;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.todoController = void 0;
const sqlTodoRepository_1 = require("../infra/persistence/sqlTodoRepository");
const createTodoUseCase_1 = require("./createTodoUseCase");
const listTodosUseCase_1 = require("./listTodosUseCase");
const deleteTodoUseCase_1 = require("./deleteTodoUseCase");
const todoRepo = new sqlTodoRepository_1.SqlTodoRepository();
const createTodoUseCase = new createTodoUseCase_1.CreateTodoUseCase(todoRepo);
const listTodosUseCase = new listTodosUseCase_1.ListTodosUseCase(todoRepo);
const deleteTodoUseCase = new deleteTodoUseCase_1.DeleteTodoUseCase(todoRepo);
const todoController = {
    create: async (req, res) => {
        const { title } = req.body;
        const userId = req.decoded.userId;
        const result = await createTodoUseCase.execute({ userId, title });
        if (result.isFailure)
            return res.status(400).json({ message: result.error });
        return res.status(201).send();
    },
    list: async (req, res) => {
        const userId = req.decoded.userId;
        const result = await listTodosUseCase.execute(userId);
        if (result.isFailure)
            return res.status(500).json({ message: result.error });
        return res.status(200).json(result.getValue());
    },
    delete: async (req, res) => {
        const id = req.params.id;
        const userId = req.decoded.userId;
        const result = await deleteTodoUseCase.execute({ userId, todoId: id });
        if (result.isFailure)
            return res.status(500).json({ message: result.error });
        return res.status(200).send();
    }
};
exports.todoController = todoController;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Todo = void 0;
const AggregateRoot_1 = require("../../../shared/core/AggregateRoot");
const Result_1 = require("../../../shared/core/Result");
class Todo extends AggregateRoot_1.AggregateRoot {
    get todoId() { return this._id; } // Expose Entity ID as todoId for Repo convenience, or use .id
    get userId() { return this.props.userId; }
    get title() { return this.props.title; }
    get isCompleted() { return this.props.isCompleted; }
    constructor(props, id) {
        super(props, id);
    }
    static create(props, id) {
        if (!props.userId || !props.title) {
            return Result_1.Result.fail("UserId and Title are required");
        }
        const todo = new Todo({
            ...props,
            isCompleted: props.isCompleted || false
        }, id);
        return Result_1.Result.ok(todo);
    }
    markCompleted() {
        this.props.isCompleted = true;
    }
}
exports.Todo = Todo;

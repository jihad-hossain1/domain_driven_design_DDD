"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.todos = void 0;
const mysql_core_1 = require("drizzle-orm/mysql-core");
const users_1 = require("./users");
exports.todos = (0, mysql_core_1.mysqlTable)('todos', {
    todoId: (0, mysql_core_1.varchar)('todo_id', { length: 36 }).primaryKey(),
    userId: (0, mysql_core_1.varchar)('user_id', { length: 36 }).notNull().references(() => users_1.users.userId, { onDelete: 'cascade' }),
    title: (0, mysql_core_1.varchar)('title', { length: 255 }).notNull(),
    isCompleted: (0, mysql_core_1.boolean)('is_completed').default(false),
    createdAt: (0, mysql_core_1.timestamp)('created_at').defaultNow(),
});

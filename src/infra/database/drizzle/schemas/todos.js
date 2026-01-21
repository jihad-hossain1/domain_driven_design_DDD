import { mysqlTable, varchar, boolean, timestamp } from 'drizzle-orm/mysql-core';
import { users } from './users.js';

export const todos = mysqlTable('todos', {
  todoId: varchar('todo_id', { length: 36 }).primaryKey(),
  userId: varchar('user_id', { length: 36 }).notNull().references(() => users.userId, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  isCompleted: boolean('is_completed').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

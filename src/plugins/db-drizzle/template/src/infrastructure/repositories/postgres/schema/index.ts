import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const healthCheck = pgTable('health_check', {
    id: serial('id').primaryKey(),
    status: text('status').notNull().default('ok'),
    createdAt: timestamp('created_at').defaultNow(),
});

import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    schema: './src/infrastructure/repositories/postgres/schema/index.ts',
    out: './drizzle',
    dialect: 'postgresql',
    dbCredentials: {
        host: process.env.DB_HOST ?? 'localhost',
        port: Number(process.env.DB_PORT ?? '5432'),
        user: process.env.DB_USER ?? 'postgres',
        password: process.env.DB_PASS ?? 'postgres',
        database: process.env.DB_DATABASE ?? 'my_database',
    },
});

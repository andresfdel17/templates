import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize({
    dialect: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? '5432'),
    username: process.env.DB_USER ?? 'postgres',
    password: process.env.DB_PASS ?? 'postgres',
    database: process.env.DB_DATABASE ?? 'my_database',
    logging: false,
    pool: {
        max: 30,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
});

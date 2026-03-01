import type { IConnectionParameters } from '../model/index.js';

const DB_HOST = process.env.DB_HOST ?? '';
const DB_USER = process.env.DB_USER ?? '';
const DB_PASS = process.env.DB_PASS ?? '';
const DB_PORT = Number(process.env.DB_PORT ?? '5432');
const DB_DATABASE = process.env.DB_DATABASE ?? '';

const BASE_CONFIG: IConnectionParameters = {
    max: 30,
    idleTimeoutMillis: 3000,
    query_timeout: 20000,
    connect_timeout: 4500,
};

export const CONNECTION_PARAMETERS: IConnectionParameters = {
    ...BASE_CONFIG,
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASS,
    database: DB_DATABASE,
};

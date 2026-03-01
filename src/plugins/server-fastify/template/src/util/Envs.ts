export const NODE_ENV = process.env.NODE_ENV?.toLowerCase() ?? 'development';
export const PREFIX = '/api';
export const LOG_LEVEL = process.env.LOG_LEVEL ?? 'info';
export const SERVICE_NAME = process.env.SERVICE_NAME ?? 'my-service';
export const DOMAIN = process.env.DOMAIN ?? '';
export const LOCAL = (process.env.LOCAL ?? 'false') === 'true';

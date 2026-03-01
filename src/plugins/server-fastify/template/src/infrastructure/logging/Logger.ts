import { DOMAIN, LOCAL, LOG_LEVEL, NODE_ENV, SERVICE_NAME } from '@util/index.js';
import winston from 'winston';

const isCI = process.env.CI === 'true' || NODE_ENV === 'test';

const ignoreHttpInProduction = winston.format((info) => {
    if (!LOCAL && !isCI && info.level === 'http') return false;
    return info;
});

const transports: winston.transport[] = [];

if (LOCAL || isCI) {
    transports.push(
        new winston.transports.Console({
            format: winston.format.combine(
                ignoreHttpInProduction(),
                LOCAL ? winston.format.colorize() : winston.format.uncolorize(),
                winston.format.simple(),
            ),
        }),
    );
} else {
    transports.push(
        new winston.transports.Console({
            format: winston.format.combine(
                ignoreHttpInProduction(),
                winston.format.timestamp(),
                winston.format.errors({ stack: true }),
                winston.format.json(),
            ),
        }),
    );
}

export const logger = winston.createLogger({
    level: LOG_LEVEL,
    format: winston.format.combine(
        ignoreHttpInProduction(),
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json(),
    ),
    defaultMeta: {
        service: SERVICE_NAME,
        domain: DOMAIN,
        environment: NODE_ENV,
    },
    transports,
});

export class Logger {
    static info(message: string, meta?: Record<string, unknown>) {
        logger.info(message, meta);
    }

    static error(message: string, meta?: Record<string, unknown>) {
        logger.error(message, meta);
    }

    static warn(message: string, meta?: Record<string, unknown>) {
        logger.warn(message, meta);
    }

    static debug(message: string, meta?: Record<string, unknown>) {
        logger.debug(message, meta);
    }

    static http(message: string, meta?: Record<string, unknown>) {
        logger.http(message, meta);
    }
}

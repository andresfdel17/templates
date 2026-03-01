import { application } from '@infrastructure/api/Application.js';
import { Logger } from '@infrastructure/logging/index.js';

let isShuttingDown = false;

const gracefulShutdown = async (signal: string) => {
    if (isShuttingDown) {
        Logger.warn(`Shutdown already in progress, ignoring ${signal}`);
        return;
    }

    isShuttingDown = true;
    Logger.info(`${signal} received, starting graceful shutdown...`);

    const shutdownTimeout = setTimeout(() => {
        Logger.error('Graceful shutdown timeout, forcing exit...');
        process.exit(1);
    }, 25000);

    try {
        Logger.info('Closing Fastify server...');
        await application.close();
        Logger.info('Fastify closed');

        clearTimeout(shutdownTimeout);
        Logger.info('Graceful shutdown completed');
        process.exit(0);
    } catch (error) {
        clearTimeout(shutdownTimeout);
        Logger.error('Error during graceful shutdown', {
            message: error instanceof Error ? error.message : String(error),
            stack: error instanceof Error ? error.stack : undefined,
        });
        process.exit(1);
    }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

export { gracefulShutdown };

import dotenv from 'dotenv';
dotenv.config();

import { createDependencyContainer } from '@configuration/index.js';
import { Logger } from '@infrastructure/logging/index.js';
import { application } from './Application.js';
import '@infrastructure/shutdown/index.js';

const start = async () => {
    const port = Number(process.env.PORT ?? 8080);
    try {
        createDependencyContainer();
        const server = await application.listen({ port, host: '0.0.0.0' });
        Logger.info(`Application running on ${server}`);
    } catch (error) {
        Logger.error('Error starting application', {
            message: error instanceof Error ? error.message : String(error),
            stack: error instanceof Error ? error.stack : undefined,
        });
        await application.close();
    }
};

start();

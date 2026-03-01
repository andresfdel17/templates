import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { checkService, health } from './HealthRouter.js';

export const initRoutes = async (application: FastifyInstance): Promise<void> => {
    const app = application.withTypeProvider<ZodTypeProvider>();

    app.get('/', checkService);
    app.get('/health', health);
};

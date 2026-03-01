import 'reflect-metadata';
import { randomBytes } from 'node:crypto';
import { errorHandler, middlewares } from '@infrastructure/api/middlewares/index.js';
import { initRoutes } from '@infrastructure/api/routers/index.js';
import { PREFIX } from '@util/index.js';
import fastify from 'fastify';
import { serializerCompiler, validatorCompiler, type ZodTypeProvider } from 'fastify-type-provider-zod';

export const application = fastify({
    genReqId: () => randomBytes(20).toString('hex'),
}).withTypeProvider<ZodTypeProvider>();

application.setValidatorCompiler(validatorCompiler);
application.setSerializerCompiler(serializerCompiler);

middlewares(application);
errorHandler(application);

application.register(initRoutes, { prefix: PREFIX });

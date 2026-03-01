import { HealthService } from '@application/services/index.js';
import { DEPENDENCY_CONTAINER } from '@configuration/index.js';
import type { IHealthService } from '@domain/repository/index.js';
import { SERVICE_NAME } from '@util/index.js';
import type { FastifyReply, FastifyRequest } from 'fastify';

export const health = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const hService = DEPENDENCY_CONTAINER.get<IHealthService>(HealthService);
    const response = await hService.health();
    return reply.send({ ...response, id: req.id });
};

export const checkService = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    return reply.send({
        service: SERVICE_NAME,
        status: 'ok',
        id: req.id,
    });
};

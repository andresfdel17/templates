import { ErrorCode, type ErrorResponse, Exception } from '@domain/exceptions/index.js';
import { Logger } from '@infrastructure/logging/index.js';
import type { FastifyError, FastifyInstance } from 'fastify';

const buildErrorResponse = (
    error: FastifyError | Error,
    cause?: string,
    statusCode?: number,
    errorCode?: ErrorCode,
    data?: any,
): ErrorResponse => ({
    isError: true,
    message: error.message,
    code: ('code' in error ? error.code : undefined) ?? errorCode,
    cause: cause ?? error.stack,
    data: data ?? null,
    timestamp: new Date().toISOString(),
    statusCode: statusCode ?? ('statusCode' in error ? error.statusCode : undefined),
});

const handleZodValidationError = (error: FastifyError): ErrorResponse | null => {
    const fastifyError = error as FastifyError & { validation?: any[] };
    if (fastifyError.validation && Array.isArray(fastifyError.validation)) {
        const firstValidation = fastifyError.validation[0];
        const message = firstValidation?.params?.issue?.message || firstValidation?.message || 'Validation error';
        return {
            isError: true,
            message,
            code: ErrorCode.BAD_MESSAGE,
            data: null,
            timestamp: new Date().toISOString(),
            statusCode: 400,
            cause: undefined,
        };
    }

    return null;
};

const translateError = (error: unknown): ErrorResponse => {
    const isFastifyError = (err: unknown): err is FastifyError =>
        typeof err === 'object' && err !== null && 'code' in err;

    if (error instanceof Exception) {
        return buildErrorResponse(error, error.cause ?? undefined, error.statusCode, error.code, error.data);
    }

    if (isFastifyError(error)) {
        const zodErrorResponse = handleZodValidationError(error);
        if (zodErrorResponse) return zodErrorResponse;
    }

    if (error instanceof SyntaxError) {
        return buildErrorResponse(
            error,
            'Syntax error in JSON',
            400,
            ErrorCode.SYNTAX_ERROR,
        );
    }

    if (error instanceof Error) {
        Logger.error('Unhandled error', {
            message: error.message,
            stack: error.stack,
        });
        return buildErrorResponse(error, 'Default translator error', 500, ErrorCode.UNKNOWN_ERROR);
    }

    Logger.error('Unhandled non-error thrown', { value: String(error) });
    return {
        isError: true,
        message: String(error),
        code: ErrorCode.UNKNOWN_ERROR,
        cause: 'Unknown error type',
        data: null,
        timestamp: new Date().toISOString(),
        statusCode: 500,
    };
};

export const errorHandler = (application: FastifyInstance): void => {
    application.setErrorHandler((error, req, reply) => {
        const exception = translateError(error);
        reply.statusCode = exception?.statusCode ?? 500;
        reply.send({ ...exception, id: req.id });
    });
};

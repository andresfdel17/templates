export enum ErrorCode {
    UNKNOWN_ERROR = 'UNKNOWN_ERROR',
    BAD_MESSAGE = 'BAD_MESSAGE',
    SYNTAX_ERROR = 'SYNTAX_ERROR',
    REPOSITORY_ERROR = 'REPOSITORY_ERROR',
    DATABASE_ERROR = 'DATABASE_ERROR',
    DATA_ERROR = 'DATA_ERROR',
    VALIDATION_ERROR = 'VALIDATION_ERROR',
}

export enum StatusCode {
    OK = 200,
    CREATED = 201,
    NO_CONTENT = 204,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    UNPROCESSABLE_ENTITY = 422,
    INTERNAL_ERROR = 500,
    BAD_GATEWAY = 502,
    SERVICE_UNAVAILABLE = 503,
}

export interface ErrorResponse {
    isError: boolean;
    message: string;
    data?: any;
    code: ErrorCode | string | undefined;
    cause: string | undefined;
    timestamp: string;
    statusCode: number | undefined;
}

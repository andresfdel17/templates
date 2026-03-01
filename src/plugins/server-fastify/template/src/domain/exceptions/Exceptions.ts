import { ErrorCode, StatusCode } from './ErrorCode.js';

export abstract class Exception {
    name: string;
    isError: boolean;
    message: string;
    code: ErrorCode;
    statusCode: number;
    cause: string | null;
    data?: any;

    constructor(message: string, code: ErrorCode, statusCode: number, cause?: string, data?: any) {
        this.name = this.constructor.name;
        this.isError = true;
        this.message = message;
        this.code = code;
        this.statusCode = statusCode;
        this.cause = cause ?? null;
        this.data = data ?? null;
    }
}

export class BadMessageException extends Exception {
    constructor(cause: string, message: string) {
        super(message, ErrorCode.BAD_MESSAGE, StatusCode.BAD_REQUEST, cause);
    }
}

export class DatabaseException extends Exception {
    constructor(cause: string, message: string) {
        super(message, ErrorCode.DATABASE_ERROR, StatusCode.INTERNAL_ERROR, cause);
    }
}

export class NotFoundException extends Exception {
    constructor(message: string, cause: string) {
        super(message, ErrorCode.DATA_ERROR, StatusCode.NOT_FOUND, cause);
    }
}

export class ValidationException extends Exception {
    constructor(message: string, cause: string) {
        super(message, ErrorCode.VALIDATION_ERROR, StatusCode.BAD_REQUEST, cause);
    }
}

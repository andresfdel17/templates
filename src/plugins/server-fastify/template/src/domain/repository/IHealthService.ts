import type { Response } from '@domain/response/index.js';

export interface IHealthService {
    health(): Promise<Response<null>>;
}

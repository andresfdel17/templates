import type { IHealthService } from '@domain/repository/index.js';
import { type Response, Result } from '@domain/response/index.js';
import { injectable } from 'inversify';

@injectable()
export class HealthService implements IHealthService {
    async health(): Promise<Response<null>> {
        return Result.ok();
    }
}

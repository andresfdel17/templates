import { db } from '../adapter/Postgres.js';
import { injectable } from 'inversify';

@injectable()
export class HealthDAO {
    async check(): Promise<boolean> {
        const result = await db.one<{ ok: number }>('SELECT 1 AS ok');
        return result.ok === 1;
    }
}

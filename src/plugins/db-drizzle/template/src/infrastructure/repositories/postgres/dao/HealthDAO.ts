import { db } from '../adapter/Postgres.js';
import { sql } from 'drizzle-orm';
import { injectable } from 'inversify';

@injectable()
export class HealthDAO {
    async check(): Promise<boolean> {
        const result = await db.execute(sql`SELECT 1 AS ok`);
        return result.rows.length > 0;
    }
}

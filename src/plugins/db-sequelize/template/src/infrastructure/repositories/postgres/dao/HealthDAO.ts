import { sequelize } from '../adapter/Postgres.js';
import { injectable } from 'inversify';
import { QueryTypes } from 'sequelize';

@injectable()
export class HealthDAO {
    async check(): Promise<boolean> {
        await sequelize.authenticate();
        const [result] = await sequelize.query<{ ok: number }>('SELECT 1 AS ok', {
            type: QueryTypes.SELECT,
        });
        return result.ok === 1;
    }
}

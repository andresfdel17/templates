import pgPromise, { type IDatabase, type IMain } from 'pg-promise';
import { CONNECTION_PARAMETERS } from './Config.js';

export const pgp: IMain = pgPromise({ schema: 'public' });
export const db: IDatabase<IMain> = pgp(CONNECTION_PARAMETERS) as IDatabase<IMain>;

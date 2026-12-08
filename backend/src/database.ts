import type { DataSourceOptions } from 'typeorm';
import { Visit } from './visits/visit.entity.js';
import { CreateVisits1765166400000 } from './migrations/1765166400000-create-visits.js';

export function databaseOptions(): DataSourceOptions {
  return {
    type: 'postgres',
    url: process.env.DATABASE_URL ?? 'postgres://teste:teste@localhost:5432/teste',
    ssl: process.env.PGSSLMODE === 'disable' ? false : { rejectUnauthorized: false },
    entities: [Visit],
    migrations: [CreateVisits1765166400000],
    migrationsRun: true,
    synchronize: false,
    extra: { max: 3 },
  };
}

import { Sequelize } from 'sequelize';
import { env } from './env.js';

/**
 * Instancia única de Sequelize (ORM) conectada a PostgreSQL en Supabase.
 * Supabase exige SSL, por eso se activa dialectOptions.ssl cuando DB_SSL=true.
 */
export const sequelize = new Sequelize(env.databaseUrl, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: env.dbSsl
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {},
});

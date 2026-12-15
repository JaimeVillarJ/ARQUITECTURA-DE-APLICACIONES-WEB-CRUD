import 'dotenv/config';

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Falta la variable de entorno ${name}. Revisa tu archivo .env`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: required('DATABASE_URL'),
  dbSsl: (process.env.DB_SSL ?? 'true') === 'true',
  corsOrigin: process.env.CORS_ORIGIN ?? '*',
};

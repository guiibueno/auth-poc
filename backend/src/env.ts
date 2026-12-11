import dotenv from 'dotenv';

dotenv.config({ path: '.env' });

export const env = {
  application: {
    port: Number(process.env.PORT ?? 3000),
    name: required('APP_NAME'),
  },

  database: {
    url:  required('DATABASE_URL'),
  },

};

function required(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}
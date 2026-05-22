import { Pool } from 'pg';
import { Signer } from '@aws-sdk/rds-signer';
import { awsCredentialsProvider } from '@vercel/functions/oidc';

let pool: Pool | null = null;

async function generateAuthToken(): Promise<string> {
  const signer = new Signer({
    hostname: process.env.PGHOST!,
    port: 5432,
    username: process.env.PGUSER || 'postgres',
    credentials: awsCredentialsProvider({
      roleArn: process.env.AWS_ROLE_ARN!,
    }),
  });
  return signer.getAuthToken();
}

export async function getPool(): Promise<Pool> {
  if (!pool) {
    const password = await generateAuthToken();
    pool = new Pool({
      host: process.env.PGHOST,
      port: 5432,
      user: process.env.PGUSER || 'postgres',
      password,
      database: process.env.PGDATABASE || 'postgres',
      ssl: { rejectUnauthorized: false },
    });
  }
  return pool;
}

export async function query<T = any>(text: string, params?: any[]): Promise<T[]> {
  const pool = await getPool();
  const result = await pool.query(text, params);
  return result.rows as T[];
}

export async function queryOne<T = any>(text: string, params?: any[]): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] || null;
}

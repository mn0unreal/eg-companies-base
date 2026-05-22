import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { query, queryOne } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const SALT_ROUNDS = 10;

export interface User {
  id: string;
  email: string;
  name: string;
  created_at: Date;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(user: AuthUser): string {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): AuthUser | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthUser;
  } catch {
    return null;
  }
}

export async function createUser(email: string, password: string, name: string): Promise<User | null> {
  const hashedPassword = await hashPassword(password);
  const id = crypto.randomUUID();
  
  try {
    const result = await queryOne<User>(
      `INSERT INTO users (id, email, password_hash, name, created_at) 
       VALUES ($1, $2, $3, $4, NOW()) 
       RETURNING id, email, name, created_at`,
      [id, email.toLowerCase(), hashedPassword, name]
    );
    return result;
  } catch (error: any) {
    if (error.code === '23505') { // Unique violation
      return null;
    }
    throw error;
  }
}

export async function authenticateUser(email: string, password: string): Promise<User | null> {
  const user = await queryOne<User & { password_hash: string }>(
    'SELECT id, email, name, password_hash, created_at FROM users WHERE email = $1',
    [email.toLowerCase()]
  );
  
  if (!user) return null;
  
  const isValid = await verifyPassword(password, user.password_hash);
  if (!isValid) return null;
  
  return { id: user.id, email: user.email, name: user.name, created_at: user.created_at };
}

export async function setAuthCookie(user: AuthUser): Promise<void> {
  const token = generateToken(user);
  const cookieStore = await cookies();
  cookieStore.set('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

export async function clearAuthCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete('auth_token');
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function getUserById(id: string): Promise<User | null> {
  return queryOne<User>(
    'SELECT id, email, name, created_at FROM users WHERE id = $1',
    [id]
  );
}

import 'dotenv/config';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';

const isProd = process.env.NODE_ENV === 'production';

function secret(name) {
  const value = process.env[name];
  if (value && value.length >= 32) return value;
  if (isProd) throw new Error(`${name} must be set (>= 32 characters) in production.`);
  // Development only: a random per-process secret, so no secret ever lives in source code.
  // Tokens stop working when the process restarts, which is acceptable locally.
  return crypto.randomBytes(48).toString('hex');
}

// ---------------------------------------------------------------------------
// DEMO CREDENTIALS — ACADEMIC DEMONSTRATION ONLY.
// The plaintext below exists solely so the instructor can log in without
// configuring anything (username "admin", password "PanHeritage2026!").
// In any real deployment set ADMIN_PASSWORD_HASH (bcrypt) in the environment;
// the API then never sees or stores the plaintext. Production refuses to start
// without the hash.
// ---------------------------------------------------------------------------
const DEMO_PASSWORD = 'PanHeritage2026!';

function passwordHash() {
  if (process.env.ADMIN_PASSWORD_HASH) return process.env.ADMIN_PASSWORD_HASH;
  if (isProd) throw new Error('ADMIN_PASSWORD_HASH must be set in production.');
  return bcrypt.hashSync(DEMO_PASSWORD, 10);
}

export const config = {
  port: Number(process.env.PORT) || 4000,
  isProd,
  jwtSecret: secret('JWT_SECRET'),
  refreshSecret: secret('JWT_REFRESH_SECRET'),
  accessTtl: '1h',
  refreshTtl: '7d',
  adminUsername: process.env.ADMIN_USERNAME || 'admin',
  adminPasswordHash: passwordHash(),
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:3000,http://localhost:8081,https://jmamaril6428.github.io')
    .split(',').map((o) => o.trim()).filter(Boolean)
};

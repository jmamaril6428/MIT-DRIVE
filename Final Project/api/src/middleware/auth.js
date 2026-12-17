import jwt from 'jsonwebtoken';
import { config } from '../config.js';

/**
 * Zero-Trust default: EVERY request must carry a valid access token unless its
 * method + path is on this explicit allowlist. New routes are therefore private
 * by default; making one public is a deliberate, reviewable change here.
 */
export const PUBLIC_ROUTES = [
  { method: 'GET', pattern: /^\/health$/ },
  { method: 'GET', pattern: /^\/sites$/ },
  { method: 'GET', pattern: /^\/sites\/[a-z0-9-]+$/ },
  { method: 'GET', pattern: /^\/photos\/[a-z0-9-]+\.(webp|jpg|png|svg)$/ },
  { method: 'POST', pattern: /^\/auth\/(login|refresh)$/ }
];

export const isPublic = (method, path) =>
  method === 'OPTIONS' || PUBLIC_ROUTES.some((r) => r.method === method && r.pattern.test(path));

/** Verify a Bearer access token (HS256 only — never accept "none" or other algorithms). */
export function verifyAccessToken(req, res, next) {
  const header = req.get('authorization') || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ error: 'Authentication required.' });
  try {
    const payload = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'], issuer: 'panheritage-api', audience: 'panheritage-clients' });
    if (payload.typ !== 'access') throw new Error('wrong token type');
    req.user = { username: payload.sub, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

/** Global gate: public allowlist passes through, everything else is verified. */
export function zeroTrustGate(req, res, next) {
  if (isPublic(req.method, req.path)) return next();
  return verifyAccessToken(req, res, next);
}

/** Role check for write operations (only "admin" exists today). */
export const requireRole = (role) => (req, res, next) =>
  req.user && req.user.role === role ? next() : res.status(403).json({ error: 'Insufficient permissions.' });

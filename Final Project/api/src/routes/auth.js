import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { config } from '../config.js';

const router = Router();
const SIGN = { algorithm: 'HS256', issuer: 'panheritage-api', audience: 'panheritage-clients' };

function issueTokens(username, role) {
  const accessToken = jwt.sign({ sub: username, role, typ: 'access' }, config.jwtSecret, { ...SIGN, expiresIn: config.accessTtl });
  const refreshToken = jwt.sign({ sub: username, role, typ: 'refresh' }, config.refreshSecret, { ...SIGN, expiresIn: config.refreshTtl });
  return { accessToken, refreshToken, tokenType: 'Bearer', expiresIn: 3600, user: { username, role } };
}

// POST /auth/login  { username, password } → access (1h) + refresh (7d) tokens
router.post('/login', async (req, res) => {
  const { username, password } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string' || !username || !password) {
    return res.status(400).json({ error: 'username and password are required.' });
  }
  // Always run bcrypt so response time does not reveal whether the username exists.
  const passwordOk = await bcrypt.compare(password, config.adminPasswordHash);
  if (username !== config.adminUsername || !passwordOk) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }
  return res.json(issueTokens(username, 'admin'));
});

// POST /auth/refresh  { refreshToken } → new token pair (rotation)
router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body || {};
  if (typeof refreshToken !== 'string' || !refreshToken) return res.status(400).json({ error: 'refreshToken is required.' });
  try {
    const payload = jwt.verify(refreshToken, config.refreshSecret, { algorithms: ['HS256'], issuer: SIGN.issuer, audience: SIGN.audience });
    if (payload.typ !== 'refresh') throw new Error('wrong token type');
    return res.json(issueTokens(payload.sub, payload.role));
  } catch {
    return res.status(401).json({ error: 'Invalid or expired refresh token.' });
  }
});

export default router;

import rateLimit from 'express-rate-limit';

const FIFTEEN_MINUTES = 15 * 60 * 1000;

const handler = (req, res, _next, options) =>
  res.status(options.statusCode).json({ error: 'Too many requests — please wait and try again.', retryAfterSeconds: Math.ceil(options.windowMs / 1000) });

// Factories: each app instance gets its own counters (also keeps tests isolated).

/** Tier 1 — every route: 100 requests per 15 minutes per IP. */
export const createGeneralLimiter = () => rateLimit({
  windowMs: FIFTEEN_MINUTES,
  limit: Number(process.env.RATE_LIMIT_GENERAL) || 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler
});

/** Tier 2 — /auth/*: 10 requests per 15 minutes per IP (slows credential stuffing). */
export const createAuthLimiter = () => rateLimit({
  windowMs: FIFTEEN_MINUTES,
  limit: Number(process.env.RATE_LIMIT_AUTH) || 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler
});

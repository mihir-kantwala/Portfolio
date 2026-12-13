// Simple in-memory rate limiter: max 2 requests per IP every 10 minutes.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 2;

const requestsByIp = new Map();

export function checkRateLimit(ip) {
  const now = Date.now();
  const recent = (requestsByIp.get(ip) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );

  if (recent.length >= MAX_REQUESTS) return false;

  requestsByIp.set(ip, [...recent, now]);
  return true;
}

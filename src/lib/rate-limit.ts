type RateLimitRecord = {
  count: number;
  lastRequest: number;
};

const rateLimitMap = new Map<string, RateLimitRecord>();

const MAX_REQUEST = 5;
const WINDOW_MS = 60 * 1000; // 1 menit

export function checkRateLimit(ip: string) {
  const now = Date.now();

  const record = rateLimitMap.get(ip);

  if (!record) {
    rateLimitMap.set(ip, {
      count: 1,
      lastRequest: now,
    });
    return { allowed: true };
  }

  // reset kalau sudah lewat window
  if (now - record.lastRequest > WINDOW_MS) {
    rateLimitMap.set(ip, {
      count: 1,
      lastRequest: now,
    });
    return { allowed: true };
  }

  // tambah count
  record.count += 1;
  record.lastRequest = now;

  if (record.count > MAX_REQUEST) {
    return {
      allowed: false,
      remainingTime: Math.ceil((WINDOW_MS - (now - record.lastRequest)) / 1000),
    };
  }

  return { allowed: true };
}
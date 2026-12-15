const buckets = new Map<string, { count: number; reset: number }>();

function bucket(key: string, windowMs: number) {
  const now = Date.now();
  let b = buckets.get(key);
  if (!b || now >= b.reset) {
    b = { count: 0, reset: now + windowMs };
    buckets.set(key, b);
  }
  return b;
}

export function rateLimit({
  key,
  limit = 10,
  windowMs = 60 * 1000,
}: {
  key: string;
  limit?: number;
  windowMs?: number;
}) {
  const b = bucket(key, windowMs);
  b.count += 1;
  return {
    allowed: b.count <= limit,
    remaining: Math.max(0, limit - b.count),
    reset: b.reset,
  };
}

export function clientKey(req: Request, suffix = "") {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  return `rl:${ip}:${suffix}`;
}

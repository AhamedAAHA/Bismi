export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

const IST = "Asia/Kolkata";

export function toISTDate(d: Date = new Date()): Date {
  return new Date(d.toLocaleString("en-US", { timeZone: IST }));
}

export function todayStr(d: Date = new Date()): string {
  return toISTDate(d).toISOString().slice(0, 10);
}

export function nowTimeStr(d: Date = new Date()): string {
  return toISTDate(d).toTimeString().slice(0, 5);
}

export function formatDate(input?: string | Date | null): string {
  if (!input) return "-";
  const d = typeof input === "string" ? new Date(input) : input;
  if (isNaN(d.getTime())) return String(input);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(input?: string | Date | null): string {
  if (!input) return "-";
  const d = typeof input === "string" ? new Date(input) : input;
  if (isNaN(d.getTime())) return String(input);
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function currency(n: number): string {
  return new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    maximumFractionDigits: 0,
  }).format(n || 0);
}

export function randomInt(max: number): number {
  const cryptoAny = crypto as {
    randomInt?: (max: number) => number;
    getRandomValues?: (buf: Uint32Array) => void;
  } | undefined;
  if (cryptoAny?.randomInt) return cryptoAny.randomInt(max);
  const buf = new Uint32Array(1);
  if (cryptoAny?.getRandomValues) {
    cryptoAny.getRandomValues(buf);
    return buf[0] % max;
  }
  return Math.floor(Math.random() * max);
}

export function randomCode(prefix = "", len = 4): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[randomInt(chars.length)];
  return `${prefix}${s}`;
}

export function randomPassword(len = 14): string {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const digits = "23456789";
  const symbols = "!@#$%^&*-_=+";
  const all = upper + lower + digits + symbols;
  const pick = (pool: string) => pool[randomInt(pool.length)];
  let s = pick(upper) + pick(lower) + pick(digits) + pick(symbols);
  for (let i = s.length; i < len; i++) s += pick(all);
  return s
    .split("")
    .sort(() => randomInt(2) - 0.5)
    .join("");
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function pct(num: number, den: number): number {
  if (!den) return 0;
  return Math.round((num / den) * 100);
}

export function normalizeNameList(input?: string | null): string | null {
  if (!input) return null;
  const names = input
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
  if (names.length === 0) return null;
  return Array.from(new Set(names)).join(", ");
}

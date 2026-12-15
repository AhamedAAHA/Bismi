import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function stripPasswords(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripPasswords);
  if (value && typeof value === "object") {
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null) return value;
    const { password, ...rest } = value as Record<string, unknown>;
    const cleaned: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(rest)) {
      cleaned[key] = stripPasswords(val);
    }
    return cleaned;
  }
  return value;
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

prisma.$use(async (params, next) => {
  const result = await next(params);
  return stripPasswords(result);
});

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// Dedicated client for authentication flows that must read password hashes.
// It intentionally does not apply the response password-stripping middleware.
export const prismaAuth = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
});

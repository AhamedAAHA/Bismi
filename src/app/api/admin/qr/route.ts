import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ok, fail, guard } from "@/lib/http";
import { todayStr } from "@/lib/utils";
import { randomCode, randomInt } from "@/lib/utils";
import { rateLimit, clientKey } from "@/lib/rateLimit";

export async function GET() {
  const { error } = await guard("ADMIN");
  if (error) return error;
  const today = todayStr();
  const code = await prisma.qrAttendanceCode.findFirst({
    where: { date: today, active: true },
    orderBy: { createdAt: "desc" },
  });
  return ok(code);
}

export async function POST(req: NextRequest) {
  const rate = rateLimit({ key: clientKey(req, "admin-qr"), limit: 20, windowMs: 60 * 1000 });
  if (!rate.allowed) {
    return fail("Too many requests. Try again later.", 429);
  }

  const { error } = await guard("ADMIN");
  if (error) return error;
  const today = todayStr();
  await prisma.qrAttendanceCode.updateMany({
    where: { date: today },
    data: { active: false },
  });

  const expires = new Date();
  expires.setHours(23, 59, 59, 999);

  let code: string;
  let attempts = 0;
  do {
    code = `QR-${today.replace(/-/g, "")}-${100000 + randomInt(900000)}`;
    attempts += 1;
    if (attempts > 10) return fail("Unable to generate a unique QR code.", 500);
  } while (await prisma.qrAttendanceCode.findUnique({ where: { code } }));

  const created = await prisma.qrAttendanceCode.create({
    data: {
      code,
      date: today,
      expiresAt: expires,
      active: true,
    },
  });
  return ok(created);
}

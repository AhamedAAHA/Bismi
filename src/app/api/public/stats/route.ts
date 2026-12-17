import { prisma } from "@/lib/prisma";
import { ok, fail } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [students, parents, classes] = await Promise.all([
      prisma.student.count(),
      prisma.parent.count(),
      prisma.class.count(),
    ]);
    return ok({ students, parents, classes });
  } catch {
    return fail("Stats unavailable", 503);
  }
}

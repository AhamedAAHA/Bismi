import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ok, fail } from "@/lib/http";
import { currentStudent } from "@/lib/portal";
import { todayStr, pct } from "@/lib/utils";
import { notifyLowMarks } from "@/lib/notify";
import { rateLimit, clientKey } from "@/lib/rateLimit";

function num(value: unknown): number {
  if (value === null || value === undefined) return 0;
  if (typeof value === "number") return value;
  if (typeof value === "object" && "low" in value) return Number((value as { low: number }).low);
  return Number(value);
}

// Auto-grade and store result
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const rate = rateLimit({ key: clientKey(req, `test-submit:${params.id}`), limit: 10, windowMs: 60 * 1000 });
  if (!rate.allowed) {
    return fail("Too many attempts. Try again later.", 429);
  }

  const student = await currentStudent();
  if (!student) return fail("Not authenticated", 401);

  const b = await req.json();
  const answers: Record<string, number> = b.answers || {};

  const test = await prisma.test.findUnique({
    where: { id: params.id },
    include: { questions: true, subject: true },
  });
  if (!test) return fail("Test not found.", 404);

  const now = new Date();
  if (now < test.startTime || now > test.endTime) {
    return fail("This test is not open right now.");
  }

  if (test.classId && (!student.classId || test.classId !== student.classId)) {
    return fail("This test is not assigned to your class.");
  }

  const durationMs = num(test.durationMin) * 60 * 1000;

  let score = 0;
  const total = test.questions.reduce((s, q) => s + num(q.marks), 0);
  const review = test.questions.map((q) => {
    const selected = answers[q.id];
    const correct = selected === q.correct;
    if (correct) score += num(q.marks);
    return {
      id: q.id,
      text: q.text,
      options: JSON.parse(q.options as string) as string[],
      selected: selected ?? null,
      correct: q.correct,
      isCorrect: correct,
    };
  });

  try {
    await prisma.$transaction(async (tx) => {
      const attempt = await tx.testAttempt.findUnique({
        where: { testId_studentId: { testId: test.id, studentId: student.id } },
      });
      if (attempt?.submitted) throw new Error("ALREADY_SUBMITTED");

      const existingResult = await tx.result.findFirst({
        where: { studentId: student.id, testId: test.id },
      });
      if (existingResult) throw new Error("RESULT_EXISTS");

      const startedAt = attempt?.startedAt ? new Date(attempt.startedAt) : now;
      if (durationMs > 0 && now.getTime() - startedAt.getTime() > durationMs) {
        throw new Error("TEST_TIME_EXPIRED");
      }

      await tx.testAttempt.upsert({
        where: { testId_studentId: { testId: test.id, studentId: student.id } },
        create: {
          testId: test.id,
          studentId: student.id,
          answers: JSON.stringify(answers),
          score,
          total,
          submitted: true,
          submittedAt: now,
          startedAt,
        },
        update: {
          answers: JSON.stringify(answers),
          score,
          total,
          submitted: true,
          submittedAt: now,
        },
      });

      await tx.result.create({
        data: {
          studentId: student.id,
          testId: test.id,
          title: test.title,
          subject: test.subject?.name || null,
          score,
          total,
          type: "TEST",
          date: todayStr(),
        },
      });
    });
  } catch (e: any) {
    if (e.message === "ALREADY_SUBMITTED") return fail("Already submitted.", 409);
    if (e.message === "RESULT_EXISTS") return fail("Result already exists.", 409);
    if (e.message === "TEST_TIME_EXPIRED") return fail("Test time has expired.", 409);
    console.error(e);
    return fail("Submission failed.", 500);
  }

  if (total > 0 && pct(score, total) < 40) {
    notifyLowMarks(student.id, test.title, score, total).catch(() => {});
  }

  return ok({
    score,
    total,
    percentage: total > 0 ? pct(score, total) : 0,
    title: test.title,
    studentName: student.user.name,
    review,
  });
}

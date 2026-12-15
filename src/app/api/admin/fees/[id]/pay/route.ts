import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ok, fail, guard } from "@/lib/http";
import { todayStr, randomInt } from "@/lib/utils";
import { rateLimit, clientKey } from "@/lib/rateLimit";

function receiptNo() {
  return `RCPT-${todayStr().replace(/-/g, "")}-${100000 + randomInt(900000)}`;
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const rate = rateLimit({ key: clientKey(req, `fee-pay:${params.id}`), limit: 30, windowMs: 60 * 1000 });
  if (!rate.allowed) {
    return fail("Too many requests. Try again later.", 429);
  }

  const { error } = await guard("ADMIN");
  if (error) return error;
  try {
    const b = await req.json();
    const fee = await prisma.fee.findUnique({ where: { id: params.id } });
    if (!fee) return fail("Fee not found.", 404);

    const amount = Number(b.amount) || fee.amount - fee.amountPaid;
    if (!Number.isFinite(amount) || amount <= 0) return fail("Invalid payment amount.");
    if (fee.amountPaid + amount > fee.amount) return fail("Payment exceeds the remaining balance.");

    const newPaid = fee.amountPaid + amount;
    const status = newPaid >= fee.amount ? "PAID" : "PARTIAL";

    let no = receiptNo();
    let attempts = 0;
    while (await prisma.receipt.findUnique({ where: { receiptNo: no } })) {
      no = receiptNo();
      attempts += 1;
      if (attempts > 10) return fail("Unable to generate a unique receipt number.", 500);
    }

    const updated = await prisma.fee.update({
      where: { id: params.id },
      data: {
        amountPaid: newPaid,
        status,
        paidDate: todayStr(),
        method: b.method || "Cash",
      },
    });

    const receipt = await prisma.receipt.create({
      data: {
        feeId: fee.id,
        receiptNo: no,
        amount,
        method: b.method || "Cash",
        date: todayStr(),
      },
    });

    return ok({ fee: updated, receipt });
  } catch (e) {
    console.error(e);
    return fail("Payment failed.", 500);
  }
}

import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { saveLead } from "@/lib/leads";
import { sendEmailLead } from "@/lib/email";
import { sendTelegramLead } from "@/lib/telegram";
import { leadApiSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Некорректный JSON в запросе." }, { status: 400 });
  }

  const raw = payload as { website?: unknown };
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    console.warn("Заявка отклонена honeypot-защитой.");
    return NextResponse.json({ ok: true });
  }

  try {
    const validated = leadApiSchema.parse(payload);
    const publicLead = {
      name: validated.name,
      phone: validated.phone,
      car: validated.car,
      problem: validated.problem,
      preferredTime: validated.preferredTime,
      consent: validated.consent,
      source: validated.source,
    };
    const record = await saveLead(publicLead);

    const notifyResults = await Promise.allSettled([
      sendTelegramLead(record),
      sendEmailLead(record),
    ]);

    notifyResults.forEach((result) => {
      if (result.status === "rejected") {
        console.warn("Не удалось отправить уведомление о заявке:", result.reason);
      }
    });

    return NextResponse.json({ ok: true, id: record.id });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          ok: false,
          message: "Проверьте поля формы.",
          errors: error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    console.error("Ошибка обработки заявки:", error);
    return NextResponse.json(
      { ok: false, message: "Не удалось отправить заявку. Попробуйте позвонить в сервис." },
      { status: 500 },
    );
  }
}

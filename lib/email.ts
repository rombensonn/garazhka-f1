import nodemailer from "nodemailer";
import type { LeadRecord } from "@/lib/leads";
import { formatMoscowDate } from "@/lib/utils";

function isEmailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS,
  );
}

export async function sendEmailLead(lead: LeadRecord) {
  if (!isEmailConfigured()) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.SMTP_USER,
    subject: "Новая заявка с сайта «Гаражка F1»",
    text: [
      "Новая заявка с сайта «Гаражка F1»",
      "",
      `Имя: ${lead.name}`,
      `Телефон: ${lead.phone}`,
      `Авто: ${lead.car || "не указано"}`,
      `Проблема: ${lead.problem}`,
      `Удобное время: ${lead.preferredTime || "не указано"}`,
      "Источник: Лендинг",
      `Дата: ${formatMoscowDate(new Date(lead.createdAt))}`,
    ].join("\n"),
  });

  return true;
}

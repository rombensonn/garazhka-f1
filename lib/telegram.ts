import type { LeadRecord } from "@/lib/leads";
import { formatMoscowDate } from "@/lib/utils";

function buildTelegramMessage(lead: LeadRecord) {
  return [
    "Новая заявка с сайта «Гаражка F1»",
    "",
    `Имя: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    `Авто: ${lead.car || "не указано"}`,
    `Проблема: ${lead.problem}`,
    `Удобное время: ${lead.preferredTime || "не указано"}`,
    "Источник: Лендинг",
    `Дата: ${formatMoscowDate(new Date(lead.createdAt))}`,
  ].join("\n");
}

export async function sendTelegramLead(lead: LeadRecord) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("Telegram не настроен: задайте TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID в .env.");
    return false;
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: buildTelegramMessage(lead),
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Telegram API вернул ${response.status}: ${text}`);
  }

  return true;
}

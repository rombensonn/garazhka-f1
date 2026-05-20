import type { Metadata } from "next";
import Link from "next/link";
import { PHONE_NUMBERS, phoneHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Политика обработки персональных данных | Гаражка F1",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-asphalt py-16">
      <div className="section-shell max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-signal">
          На главную
        </Link>
        <h1 className="mt-8 text-4xl font-semibold text-warm-white">Политика обработки персональных данных</h1>
        <div className="mt-8 glass-panel p-6">
          <div className="glass-content space-y-5 text-base leading-7 text-metal">
            <p>
              Это placeholder-страница. Перед публикацией сайта её нужно заменить на полноценную юридическую
              политику обработки персональных данных, подготовленную под фактического владельца сайта и порядок
              обработки заявок.
            </p>
            <p>
              Форма заявки собирает имя, телефон, марку автомобиля, описание задачи и удобное время связи. Данные
              используются для обратной связи по обращению.
            </p>
            <p>
              Контактные телефоны сервиса:
              {" "}
              {PHONE_NUMBERS.map((phone, index) => (
                <span key={phone}>
                  <a href={phoneHref(phone)} className="text-warm-white underline decoration-signal/60 underline-offset-4">
                    {phone}
                  </a>
                  {index < PHONE_NUMBERS.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

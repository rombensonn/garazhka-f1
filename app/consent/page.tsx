import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных | Гаражка F1",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ConsentPage() {
  return (
    <main className="min-h-screen bg-asphalt py-16">
      <div className="section-shell max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-signal">
          На главную
        </Link>
        <h1 className="mt-8 text-4xl font-semibold text-warm-white">Согласие на обработку персональных данных</h1>
        <div className="mt-8 glass-panel p-6">
          <div className="glass-content space-y-5 text-base leading-7 text-metal">
            <p>
              Это placeholder-страница. Перед публикацией её нужно заменить на актуальный текст согласия,
              подготовленный под владельца сайта, цели обработки и используемые каналы уведомлений.
            </p>
            <p>
              Пользователь, отправляя форму заявки, подтверждает согласие на обработку указанных данных для связи
              по вопросу ремонта или записи на осмотр.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

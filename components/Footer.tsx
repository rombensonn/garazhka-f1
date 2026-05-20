import Link from "next/link";
import { MAPS_URL, PHONE_NUMBERS, phoneHref } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-pit-black py-10">
      <div className="section-shell grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-2xl font-black uppercase tracking-[0.08em] text-warm-white">Гаражка F1</p>
          <p className="mt-2 text-sm font-black uppercase tracking-[0.18em] text-steel">industrial auto service</p>
          <p className="mt-4 text-sm leading-6 text-steel">Химки, микрорайон Планерная, 2</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-forge">Телефоны</p>
            <div className="mt-3 grid gap-2">
              {PHONE_NUMBERS.map((phone) => (
                <a key={phone} href={phoneHref(phone)} className="text-sm text-metal transition hover:text-white">
                  {phone}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-forge">Документы</p>
            <div className="mt-3 grid gap-2 text-sm text-metal">
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="transition hover:text-white">
                Яндекс Карты
              </a>
              <Link href="/privacy" className="transition hover:text-white">
                Политика обработки персональных данных
              </Link>
              <Link href="/consent" className="transition hover:text-white">
                Согласие на обработку персональных данных
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="section-shell mt-8 border-t border-white/10 pt-6 text-sm text-steel">
        © {new Date().getFullYear()} Гаражка F1. Информация на сайте требует проверки перед публикацией.
      </div>
    </footer>
  );
}

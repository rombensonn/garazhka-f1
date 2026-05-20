import { CalendarCheck, Clock3, ExternalLink, MapPin, Phone, Route } from "lucide-react";
import { MAPS_URL, PHONE_NUMBERS, PRIMARY_PHONE, phoneHref } from "@/lib/utils";

export function Contacts() {
  return (
    <section id="contacts" className="section-padding bg-asphalt">
      <div className="section-shell">
        <div className="gsap-reveal">
          <p className="eyebrow">контакты</p>
          <h2 className="section-title mt-3">Планерная, 2. Цех на связи.</h2>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="industrial-panel gsap-reveal p-5 sm:p-6">
            <div className="industrial-content space-y-6">
              <div>
                <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-forge">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Адрес
                </p>
                <p className="mt-3 text-2xl font-black uppercase leading-tight text-warm-white">Химки, микрорайон Планерная, 2</p>
              </div>

              <div>
                <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-forge">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Телефоны
                </p>
                <div className="mt-3 grid gap-2">
                  {PHONE_NUMBERS.map((phone) => (
                    <a
                      key={phone}
                      href={phoneHref(phone)}
                      className="border border-white/10 bg-white/[0.06] px-4 py-3 text-lg font-black text-warm-white transition hover:border-forge/50 hover:text-forge"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-forge">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                  Режим работы
                </p>
                <dl className="mt-3 grid gap-2 text-base text-metal">
                  <div className="flex items-center justify-between gap-4 bg-white/[0.06] px-4 py-3">
                    <dt>Пн–Пт</dt>
                    <dd className="font-black text-warm-white">10:00–20:00</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 bg-white/[0.06] px-4 py-3">
                    <dt>Сб–Вс</dt>
                    <dd className="font-black text-warm-white">10:00–18:00</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="industrial-panel gsap-reveal p-5 sm:p-6">
            <div className="industrial-content flex h-full flex-col justify-between gap-8">
              <div>
                <p className="text-3xl font-black uppercase leading-tight text-warm-white">Перед визитом лучше позвонить и подтвердить запись.</p>
                <p className="mt-4 text-base leading-7 text-metal">
                  Можно позвонить, оставить заявку или открыть маршрут в Яндекс Картах. Тяжёлая карта не
                  загружается автоматически, чтобы страница быстрее открывалась с телефона.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <a href={phoneHref(PRIMARY_PHONE)} className="btn btn-primary cta-gsap">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Позвонить
                </a>
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className="btn btn-secondary cta-gsap">
                  <Route className="h-4 w-4" aria-hidden="true" />
                  Маршрут
                </a>
                <a href="#booking" className="btn btn-secondary cta-gsap">
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  Записаться
                </a>
              </div>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="group min-h-[230px] border border-white/10 bg-[linear-gradient(135deg,rgba(211,58,34,0.28),rgba(13,15,14,0.94)),linear-gradient(90deg,rgba(244,239,227,0.08)_1px,transparent_1px),linear-gradient(rgba(244,239,227,0.08)_1px,transparent_1px)] bg-[length:auto,30px_30px,30px_30px] p-5 transition hover:border-forge/60"
              >
                <span className="flex h-full flex-col justify-between">
                  <span className="flex items-start justify-between gap-4">
                    <span>
                      <span className="block text-sm text-metal">Яндекс Карты</span>
                      <span className="mt-2 block text-3xl font-black uppercase leading-none text-warm-white">Химки, Планерная, 2</span>
                    </span>
                    <ExternalLink className="h-5 w-5 text-forge transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                  <span className="diagonal-cut mt-8 inline-flex w-fit items-center gap-2 bg-asphalt/80 px-4 py-3 text-sm font-black uppercase tracking-[0.08em] text-warm-white">
                    Открыть маршрут
                    <Route className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

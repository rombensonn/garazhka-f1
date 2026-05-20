import { BadgeCheck, Banknote, CalendarCheck2, Car, Gauge, Settings2 } from "lucide-react";

const trustItems = [
  {
    icon: Gauge,
    title: "Осмотр по делу",
    text: "помогаем быстро понять источник проблемы",
  },
  {
    icon: Settings2,
    title: "Широкий цех",
    text: "собираем слесарные, кузовные и сварочные работы в одном сервисе",
  },
  {
    icon: CalendarCheck2,
    title: "Запись заранее",
    text: "согласуем визит, чтобы не тратить время у ворот",
  },
  {
    icon: Banknote,
    title: "Оплата картой",
    text: "принимаем оплату удобным способом",
  },
  {
    icon: Car,
    title: "Разные марки",
    text: "берем легковые и коммерческие автомобили разных производителей",
  },
  {
    icon: BadgeCheck,
    title: "Срочные задачи",
    text: "можно обратиться по выхлопу, ходовой и базовому обслуживанию",
  },
] as const;

export function Trust() {
  return (
    <section className="section-padding rail-frame bg-carbon">
      <div className="section-shell">
        <div className="gsap-reveal max-w-4xl">
          <p className="eyebrow">доверие</p>
          <h2 className="section-title mt-3">Не обещаем невозможное. Делаем понятное.</h2>
        </div>

        <div className="mt-10 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {trustItems.map(({ icon: Icon, title, text }) => (
            <article key={title} className="gsap-reveal bg-asphalt p-6 transition hover:bg-pit-black">
              <div className="flex items-start gap-5">
                <span className="diagonal-cut flex h-11 w-11 shrink-0 items-center justify-center bg-white/[0.08] text-forge">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xl font-black uppercase leading-none text-warm-white">{title}</span>
                  <span className="mt-3 block text-sm leading-6 text-metal">{text}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

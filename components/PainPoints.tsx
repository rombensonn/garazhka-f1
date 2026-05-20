import { BadgeDollarSign, Clock3, MessageSquareText, Smartphone } from "lucide-react";

const painPoints = [
  {
    icon: BadgeDollarSign,
    title: "Без сюрпризов по работам",
    text: "До старта проговариваем задачу, ориентир по цене и то, что реально нужно делать сейчас.",
  },
  {
    icon: Clock3,
    title: "Осмотр по записи",
    text: "Если машина шумит, течет или потеряла тягу, поможем выбрать время и подготовиться к визиту.",
  },
  {
    icon: MessageSquareText,
    title: "Понятный разговор",
    text: "Вы описываете симптомы и автомобиль, мы уточняем детали без давления и пустых обещаний.",
  },
  {
    icon: Smartphone,
    title: "Запись в один клик",
    text: "Звонок, маршрут и форма заявки всегда рядом: удобно с телефона, без лишней карты на полэкрана.",
  },
] as const;

export function PainPoints() {
  return (
    <section className="section-padding rail-frame bg-pit-black">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div className="gsap-reveal">
            <p className="eyebrow">сначала ясность</p>
            <h2 className="section-title mt-3">
              Цех, где сначала разбираются в задаче
            </h2>
          </div>
          <p className="section-lead gsap-reveal lg:justify-self-end">
            Машина может приехать с шумом, течью, ударом по кузову или ошибкой на панели. Важно быстро отделить срочное от лишнего и согласовать понятный план.
          </p>
        </div>

        <div className="mt-10 grid gap-px border border-white/10 bg-white/10 lg:grid-cols-4">
          {painPoints.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className="gsap-reveal bg-asphalt p-6 transition hover:bg-graphite">
              <div className="flex items-start justify-between gap-5">
                <span className="text-xs font-black uppercase tracking-[0.18em] text-steel">0{index + 1}</span>
                <span className="diagonal-cut flex h-12 w-12 items-center justify-center bg-signal/15 text-forge">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-10 text-2xl font-black uppercase leading-none text-warm-white">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-metal">{text}</p>
            </article>
          ))}
        </div>

        <div className="gsap-reveal mt-10 border-y border-white/10 py-5">
          <p className="max-w-5xl text-2xl font-black uppercase leading-tight text-warm-white sm:text-3xl">
            Слесарка, сварка, кузов и диагностика собраны в одном индустриальном маршруте: заявка, осмотр, согласование, работа, выдача.
          </p>
        </div>
      </div>
    </section>
  );
}

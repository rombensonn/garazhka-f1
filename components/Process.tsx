import Image from "next/image";
import { CalendarPlus, ClipboardCheck, MessagesSquare, Wrench } from "lucide-react";
import { sitePath } from "@/lib/utils";

const steps = [
  {
    icon: CalendarPlus,
    title: "Заявка или звонок",
    text: "Марка авто, симптом, удобное время и срочность задачи.",
  },
  {
    icon: MessagesSquare,
    title: "Уточнение по симптомам",
    text: "Понимаем, нужен ли осмотр сразу или можно подготовить детали.",
  },
  {
    icon: ClipboardCheck,
    title: "Осмотр и согласование",
    text: "Фиксируем объем, ориентир по стоимости и сроки до начала работ.",
  },
  {
    icon: Wrench,
    title: "Ремонт и выдача",
    text: "Делаем работу, возвращаем автомобиль и принимаем оплату удобным способом.",
  },
] as const;

export function Process() {
  return (
    <section id="process" className="section-padding bg-asphalt">
      <div className="section-shell">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="gsap-reveal">
            <p className="eyebrow">процесс</p>
            <h2 className="section-title mt-3">Маршрут машины через сервис</h2>
          </div>
          <div className="gsap-reveal lg:justify-self-end">
            <a href="#booking" className="btn btn-primary cta-gsap">
              Описать проблему
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <div className="grid gap-px border border-white/10 bg-white/10">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="gsap-reveal grid gap-5 bg-pit-black p-5 sm:grid-cols-[5rem_1fr]">
                <div>
                  <span className="block text-4xl font-black uppercase leading-none text-signal">0{index + 1}</span>
                  <span className="mt-4 flex h-12 w-12 items-center justify-center border border-white/10 bg-white/[0.06] text-forge">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-black uppercase leading-none text-warm-white">{title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-metal">{text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="industrial-panel gsap-reveal min-h-[520px]">
            <div className="industrial-content flex h-full flex-col">
              <div className="relative min-h-[360px] grow overflow-hidden">
                <Image
                  src={sitePath("/industrial/diagnostics-bay.png")}
                  alt="Диагностика автомобиля в индустриальном автосервисе"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/10 to-transparent" />
              </div>
              <div className="p-6">
                <p className="machine-label w-fit">diagnostic bay</p>
                <p className="mt-5 text-3xl font-black uppercase leading-none text-warm-white">
                  Ошибку мало считать. Нужно понять причину.
                </p>
                <p className="mt-4 text-base leading-7 text-metal">
                  Поэтому процесс строится вокруг осмотра, разговора и согласования, а не вокруг случайной замены деталей.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowRight, CarFront, Check, Cog, Flame, Gauge, Shield } from "lucide-react";
import { services, sitePath } from "@/lib/utils";

const highlights = [
  { icon: Gauge, title: "Диагностика", text: "ошибки, двигатель, электрика, шумы" },
  { icon: Flame, title: "Сварка", text: "выхлоп, металл, локальный ремонт" },
  { icon: Shield, title: "Кузов", text: "кузовные работы и антикор" },
  { icon: Cog, title: "Слесарка", text: "ходовая, тормоза, КПП, ТО" },
] as const;

export function Services() {
  return (
    <section id="services" className="section-padding rail-frame bg-[linear-gradient(180deg,#111410,#070706)]">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="gsap-reveal">
            <p className="eyebrow">услуги</p>
            <h2 className="section-title mt-3">Не витрина услуг, а рабочие посты</h2>
          </div>
          <p className="section-lead gsap-reveal lg:justify-self-end">
            Берем частые задачи по ходовой, выхлопу, кузову, сварке, КПП, АКПП, двигателю и базовому обслуживанию. Если задача пограничная, сначала уточняем по телефону.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="industrial-panel gsap-reveal min-h-[520px]">
            <div className="industrial-content flex h-full flex-col">
              <div className="relative min-h-[330px] grow overflow-hidden">
                <Image
                  src={sitePath("/industrial/welding-exhaust.png")}
                  alt="Сварочные работы с выхлопной системой в автосервисе"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/18 to-transparent" />
              </div>
              <div className="p-6">
                <p className="machine-label w-fit">metal work / exhaust</p>
                <h3 className="mt-5 text-3xl font-black uppercase leading-none text-warm-white">
                  Сварка и выхлоп с нормальной геометрией
                </h3>
                <p className="mt-4 text-base leading-7 text-metal">
                  Выхлопная система, глушитель, локальная сварка и задачи, где важны аккуратный шов, посадка детали и понятное согласование.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, text }) => (
              <article key={title} className="gsap-reveal bg-asphalt p-6 transition hover:bg-graphite">
                <div className="diagonal-cut flex h-12 w-12 items-center justify-center bg-signal text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-10 text-2xl font-black uppercase leading-none text-warm-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-metal">{text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {services.map((group) => (
            <article key={group.title} className="service-card industrial-panel card-hover min-h-[248px] p-5">
              <div className="industrial-content">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-black uppercase leading-tight text-warm-white">{group.title}</h3>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-forge" aria-hidden="true" />
                </div>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-metal">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-forge" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="gsap-reveal mt-6 border border-white/10 bg-white/[0.045] p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="diagonal-cut flex h-12 w-12 shrink-0 items-center justify-center bg-signal text-white">
              <CarFront className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="text-lg font-black uppercase leading-7 text-warm-white">
              Работаем с легковыми, коммерческими, отечественными, европейскими, японскими, корейскими и
              китайскими автомобилями.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

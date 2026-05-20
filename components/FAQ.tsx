import { HelpCircle } from "lucide-react";

export const faqItems = [
  {
    question: "Можно ли приехать без записи?",
    answer:
      "Лучше заранее позвонить и уточнить возможность приёма. Так проще не ждать в очереди и сразу понять, когда мастер сможет посмотреть автомобиль.",
  },
  {
    question: "Можно ли заранее узнать стоимость ремонта?",
    answer:
      "Ориентир можно обсудить по телефону или через заявку, но точная стоимость зависит от осмотра и объёма работ.",
  },
  {
    question: "Делаете ли кузовной ремонт?",
    answer: "Да, в карточке сервиса указаны кузовной ремонт, сварочные работы и антикор.",
  },
  {
    question: "Работаете ли с дизельными автомобилями?",
    answer: "Да, в особенностях сервиса указан дизельный автосервис.",
  },
  {
    question: "Есть ли оплата картой?",
    answer: "Да, в карточке указана возможность оплаты картой.",
  },
  {
    question: "Где находится сервис?",
    answer:
      "Адрес из карточки: Химки, микрорайон Планерная, 2. Перед визитом лучше подтвердить актуальность адреса и запись по телефону.",
  },
] as const;

export function FAQ() {
  return (
    <section className="section-padding rail-frame bg-pit-black">
      <div className="section-shell">
        <div className="gsap-reveal max-w-3xl">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title mt-3">Вопросы перед воротами сервиса</h2>
        </div>

        <div className="mt-10 grid gap-px border border-white/10 bg-white/10 lg:grid-cols-2">
          {faqItems.map((item) => (
            <details key={item.question} className="gsap-reveal group bg-asphalt p-5 transition open:bg-graphite">
              <summary className="flex cursor-pointer list-none items-start gap-4 text-left">
                <span className="diagonal-cut mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-signal/15 text-forge">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="pr-6 text-lg font-black uppercase leading-tight text-warm-white">{item.question}</span>
              </summary>
              <p className="mt-4 pl-[52px] text-base leading-7 text-metal">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

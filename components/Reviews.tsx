import { ExternalLink, Star } from "lucide-react";
import { MAPS_URL } from "@/lib/utils";

const reviews = [
  {
    text: "Отвалился в дороге глушитель, созвонился, приехал, заварили оперативно и по адекватной цене.",
    author: "Andrey R.",
  },
  {
    text: "Сделали всё оперативно, быстро. В очереди не стоял. Относительно недорого.",
    author: "Григорий Синеглазов",
  },
  {
    text: "Решили проблему, которую не могли решить многочисленные другие сервисы, с максимальной скоростью и качеством.",
    author: "Иван",
  },
  {
    text: "Ребята работают быстро, грамотно.",
    author: "Ринат Атауллин",
  },
  {
    text: "Разобрались с коробкой, отрегулировали клапана, поменяли масла. Цены хорошие.",
    author: "Иван Паралел",
  },
  {
    text: "Ребята делают качественно и быстро. Слесарные и кузовные работы. Заказ деталей, их качество и стоимость обсуждается с клиентом.",
    author: "Оленька Петрова",
  },
] as const;

export function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-asphalt">
      <div className="section-shell">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="gsap-reveal">
            <p className="eyebrow">отзывы</p>
            <h2 className="section-title mt-3">Голос клиентов без рекламного лака</h2>
          </div>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="industrial-panel card-hover gsap-reveal p-5 lg:justify-self-end"
          >
            <span className="industrial-content flex items-center gap-4">
              <span className="diagonal-cut flex h-12 w-12 shrink-0 items-center justify-center bg-signal text-white">
                <Star className="h-6 w-6 fill-current" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-4xl font-black leading-none text-warm-white">4,3</span>
                <span className="mt-1 flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-metal">
                  54 оценки на Яндекс Картах
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </span>
          </a>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review, index) => (
            <article key={`${review.author}-${review.text}`} className="review-card industrial-panel card-hover p-5">
              <div className="industrial-content flex h-full flex-col">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-black uppercase tracking-[0.18em] text-steel">review / 0{index + 1}</span>
                  <span className="flex gap-1 text-forge" aria-label="Положительный отзыв">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                  </span>
                </div>
                <p className="mt-7 grow text-lg font-semibold leading-7 text-warm-white">«{review.text}»</p>
                <p className="mt-6 text-sm font-black uppercase tracking-[0.12em] text-metal">{review.author}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

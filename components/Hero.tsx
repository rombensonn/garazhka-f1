"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight, CalendarCheck, Gauge, MapPin, Phone, Route, ShieldCheck, Wrench } from "lucide-react";
import { gsap } from "gsap";
import { MAPS_URL, PRIMARY_PHONE, phoneHref, sitePath } from "@/lib/utils";

const badges = [
  { icon: Gauge, label: "диагностика без тумана" },
  { icon: ShieldCheck, label: "кузов, сварка, слесарка" },
  { icon: MapPin, label: "Химки, Планерная, 2" },
  { icon: CalendarCheck, label: "работаем по записи" },
] as const;

const stats = [
  { value: "4,3", label: "рейтинг на Яндекс Картах" },
  { value: "54", label: "оценки клиентов" },
  { value: "10:00", label: "старт смены сервиса" },
] as const;

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !rootRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from("[data-hero-item]", {
          opacity: 0,
          y: 28,
          duration: 0.75,
          stagger: 0.08,
        })
        .from(".hero-metric", { opacity: 0, y: 18, duration: 0.58, stagger: 0.08 }, "-=0.42");

      gsap.to(".hero-rail", {
        xPercent: 6,
        duration: 5.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative isolate min-h-[88svh] overflow-hidden border-b border-white/10 bg-asphalt pt-10"
    >
      <Image
        src={sitePath("/industrial/hero-service-bay.png")}
        alt="Индустриальный автосервис Гаражка F1: автомобиль на подъемнике в рабочей зоне"
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover object-center"
      />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(7,7,6,0.95)_0%,rgba(7,7,6,0.84)_36%,rgba(7,7,6,0.34)_72%,rgba(7,7,6,0.7)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-garage-grid bg-[length:44px_44px] opacity-35" />
      <div className="hero-rail absolute left-[-7rem] top-28 h-16 w-[42rem] -rotate-[14deg] border-y border-forge/25 bg-signal/10" />
      <div className="hero-rail absolute bottom-32 right-[-14rem] h-20 w-[46rem] -rotate-[14deg] border-y border-white/10 bg-white/[0.045]" />

      <div className="section-shell flex min-h-[calc(88svh-2.5rem)] flex-col justify-end gap-10 pb-10 pt-20 lg:pb-14 lg:pt-24">
        <div className="max-w-5xl">
          <p data-hero-item className="eyebrow">
            кузов / сварка / диагностика / ходовая
          </p>
          <h1
            data-hero-item
            className="mt-5 max-w-5xl text-balance text-5xl font-black uppercase leading-[0.86] tracking-normal text-warm-white sm:text-7xl lg:text-[7.25rem]"
          >
            Гаражка F1
          </h1>
          <p data-hero-item className="mt-5 max-w-3xl text-pretty text-xl font-semibold leading-8 text-chalk sm:text-2xl">
            Индустриальный автосервис в Химках: сначала находим причину, потом согласуем работы и только после этого беремся за ремонт.
          </p>
          <p data-hero-item className="mt-4 max-w-2xl text-base leading-7 text-metal sm:text-lg">
            Слесарные, кузовные и сварочные работы для легковых и коммерческих автомобилей. Приезжайте по записи на Планерную, 2.
          </p>

          <div data-hero-item className="mt-7 flex flex-wrap gap-2">
            {badges.map(({ icon: Icon, label }) => (
              <span key={label} className="machine-label">
                <Icon className="h-4 w-4 text-forge" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>

          <div data-hero-item className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#booking" className="btn btn-primary cta-gsap">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              Записаться в цех
            </a>
            <a href={phoneHref(PRIMARY_PHONE)} className="btn btn-secondary cta-gsap">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Позвонить в сервис
            </a>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="btn btn-ghost cta-gsap">
              <Route className="h-4 w-4" aria-hidden="true" />
              Маршрут
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="hero-metric bg-asphalt/80 p-5 backdrop-blur-md">
              <p className="text-4xl font-black uppercase leading-none text-warm-white">{item.value}</p>
              <p className="mt-2 text-xs font-black uppercase tracking-[0.16em] text-steel">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="h-10 overflow-hidden border-t border-white/10">
          <div className="flex min-w-max animate-[marquee_22s_linear_infinite] gap-6 pt-3 text-xs font-black uppercase tracking-[0.28em] text-steel">
            <span>ремонт ходовой</span>
            <span>сварочные работы</span>
            <span>ремонт выхлопа</span>
            <span>кузовные работы</span>
            <span>диагностика</span>
            <span>планерная 2</span>
          </div>
        </div>
      </div>
    </section>
  );
}

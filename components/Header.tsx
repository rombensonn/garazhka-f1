"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { PRIMARY_PHONE, phoneHref } from "@/lib/utils";

const navItems = [
  { href: "#services", label: "Услуги" },
  { href: "#process", label: "Процесс" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contacts", label: "Контакты" },
] as const;

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-asphalt/90 backdrop-blur-xl">
      <div className="section-shell flex min-h-[72px] items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3" aria-label="Гаражка F1, на начало страницы">
          <span className="diagonal-cut flex h-11 w-11 items-center justify-center bg-signal text-base font-black text-white shadow-glow">
            F1
          </span>
          <span className="leading-tight">
            <span className="block text-base font-black uppercase tracking-[0.08em] text-warm-white">Гаражка F1</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-steel">
              industrial auto service
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-black uppercase tracking-[0.16em] text-metal transition hover:text-forge"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a className="machine-label" href={phoneHref(PRIMARY_PHONE)}>
            {PRIMARY_PHONE}
          </a>
          <a className="btn btn-primary cta-gsap min-w-[156px]" href={phoneHref(PRIMARY_PHONE)} aria-label="Позвонить в сервис">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Позвонить
          </a>
        </div>

        <button
          className="diagonal-cut inline-flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.08] text-warm-white lg:hidden"
          type="button"
          aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-asphalt/95 lg:hidden">
          <div className="section-shell flex flex-col gap-2 py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-white/10 px-2 py-3 text-sm font-black uppercase tracking-[0.14em] text-warm-white transition hover:text-forge"
              >
                {item.label}
              </a>
            ))}
            <a
              href={phoneHref(PRIMARY_PHONE)}
              onClick={closeMenu}
              className="btn btn-primary cta-gsap mt-2 w-full"
              aria-label="Позвонить в Гаражка F1"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {PRIMARY_PHONE}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

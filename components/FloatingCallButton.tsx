"use client";

import { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { gsap } from "gsap";
import { PRIMARY_PHONE, phoneHref } from "@/lib/utils";

export function FloatingCallButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > 420);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !buttonRef.current) {
      return;
    }

    const animation = gsap.fromTo(
      buttonRef.current,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", delay: 0.45 },
    );

    const pulse = gsap.to(buttonRef.current, {
      scale: 1.035,
      duration: 1.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1.2,
    });

    return () => {
      animation.kill();
      pulse.kill();
    };
  }, [isVisible]);

  return (
    <a
      ref={buttonRef}
      href={phoneHref(PRIMARY_PHONE)}
      className={
        isVisible
          ? "diagonal-cut fixed bottom-4 left-4 right-4 z-50 flex min-h-14 translate-y-0 items-center justify-center gap-2 bg-signal px-5 py-4 text-base font-black uppercase tracking-[0.08em] text-white opacity-100 shadow-glow transition md:hidden"
          : "diagonal-cut pointer-events-none fixed bottom-4 left-4 right-4 z-50 flex min-h-14 translate-y-5 items-center justify-center gap-2 bg-signal px-5 py-4 text-base font-black uppercase tracking-[0.08em] text-white opacity-0 shadow-glow transition md:hidden"
      }
      aria-label={`Позвонить в Гаражка F1: ${PRIMARY_PHONE}`}
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
    >
      <Phone className="h-5 w-5" aria-hidden="true" />
      Позвонить
    </a>
  );
}

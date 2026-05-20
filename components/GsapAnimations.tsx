"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ListenerRecord = {
  element: HTMLElement;
  enter: () => void;
  leave: () => void;
};

export function GsapAnimations() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 84%",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".service-card").forEach((element, index) => {
        gsap.from(element, {
          opacity: 0,
          y: 28,
          duration: 0.62,
          delay: index * 0.035,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".review-card").forEach((element, index) => {
        gsap.from(element, {
          opacity: 0,
          y: 18,
          duration: 0.58,
          delay: index * 0.04,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
          },
        });
      });
    });

    const listenerRecords: ListenerRecord[] = gsap.utils
      .toArray<HTMLElement>(".cta-gsap")
      .map((element) => {
        const enter = () =>
          gsap.to(element, {
            scale: 1.025,
            duration: 0.18,
            ease: "power2.out",
          });
        const leave = () =>
          gsap.to(element, {
            scale: 1,
            duration: 0.18,
            ease: "power2.out",
          });

        element.addEventListener("pointerenter", enter);
        element.addEventListener("pointerleave", leave);

        return { element, enter, leave };
      });

    return () => {
      listenerRecords.forEach(({ element, enter, leave }) => {
        element.removeEventListener("pointerenter", enter);
        element.removeEventListener("pointerleave", leave);
      });
      ctx.revert();
    };
  }, []);

  return null;
}

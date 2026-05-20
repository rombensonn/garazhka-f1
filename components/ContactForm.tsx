"use client";

import Image from "next/image";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PhoneCall, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { sitePath } from "@/lib/utils";
import { leadFormSchema } from "@/lib/validation";

type FormValues = z.input<typeof leadFormSchema>;
type SubmitState =
  | { type: "success"; message: string }
  | { type: "error"; message: string }
  | null;

const defaultValues: FormValues = {
  name: "",
  phone: "",
  car: "",
  problem: "",
  preferredTime: "",
  consent: false,
  source: "landing",
  website: "",
};

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues,
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitState(null);

    try {
      const response = await fetch(sitePath("/api/lead"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

      if (!response.ok || !result?.ok) {
        throw new Error(result?.message || "Не удалось отправить заявку.");
      }

      reset(defaultValues);
      setSubmitState({
        type: "success",
        message:
          "Заявка отправлена. Сервис свяжется с вами для уточнения деталей. Перед визитом лучше подтвердить время записи по телефону.",
      });
    } catch (error) {
      setSubmitState({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Не удалось отправить заявку. Попробуйте ещё раз или позвоните в сервис.",
      });
    }
  };

  return (
    <section id="booking" className="section-padding rail-frame bg-[linear-gradient(180deg,#1f2421,#070706)]">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <div className="gsap-reveal">
          <p className="eyebrow">запись</p>
          <h2 className="section-title mt-3">Передайте симптомы в цех</h2>
          <p className="section-lead mt-5">
            Оставьте контакты, автомобиль и проблему. Мы свяжемся, уточним детали и подскажем ближайший удобный формат визита.
          </p>

          <div className="industrial-panel mt-8 overflow-hidden">
            <div className="industrial-content">
              <div className="relative min-h-[280px] overflow-hidden">
                <Image
                  src={sitePath("/industrial/diagnostics-bay.png")}
                  alt="Диагностический пост автосервиса Гаражка F1"
                  fill
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/20 to-transparent" />
              </div>
              <div className="p-5">
                <p className="machine-label w-fit">
                  <PhoneCall className="h-4 w-4 text-forge" aria-hidden="true" />
                  быстрый контакт
                </p>
                <p className="mt-5 text-2xl font-black uppercase leading-tight text-warm-white">
                  Перед визитом лучше позвонить и подтвердить запись.
                </p>
              </div>
            </div>
          </div>
        </div>

        <form className="industrial-panel gsap-reveal p-5 sm:p-6" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="industrial-content grid gap-5">
            <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label>
                Сайт
                <input tabIndex={-1} autoComplete="off" {...register("website")} />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="name">
                  Имя
                </label>
                <input
                  id="name"
                  className="input-field mt-2"
                  autoComplete="name"
                  placeholder="Например, Андрей"
                  {...register("name")}
                />
                {errors.name ? <p className="field-error">{errors.name.message}</p> : null}
              </div>

              <div>
                <label className="field-label" htmlFor="phone">
                  Телефон
                </label>
                <input
                  id="phone"
                  className="input-field mt-2"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+7 (___) ___-__-__"
                  {...register("phone")}
                />
                {errors.phone ? <p className="field-error">{errors.phone.message}</p> : null}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="car">
                  Марка и модель автомобиля
                </label>
                <input
                  id="car"
                  className="input-field mt-2"
                  placeholder="Например, Kia Rio"
                  {...register("car")}
                />
                {errors.car ? <p className="field-error">{errors.car.message}</p> : null}
              </div>

              <div>
                <label className="field-label" htmlFor="preferredTime">
                  Удобное время для связи
                </label>
                <input
                  id="preferredTime"
                  className="input-field mt-2"
                  placeholder="Сегодня после 16:00"
                  {...register("preferredTime")}
                />
                {errors.preferredTime ? <p className="field-error">{errors.preferredTime.message}</p> : null}
              </div>
            </div>

            <div>
              <label className="field-label" htmlFor="problem">
                Что нужно сделать / какая проблема
              </label>
              <textarea
                id="problem"
                className="input-field mt-2 min-h-32 resize-y"
                placeholder="Опишите симптомы, задачу по ремонту или нужную услугу"
                {...register("problem")}
              />
              {errors.problem ? <p className="field-error">{errors.problem.message}</p> : null}
            </div>

            <label className="flex gap-3 text-sm leading-6 text-metal">
              <input
                type="checkbox"
                className="mt-1 h-5 w-5 shrink-0 rounded border-white/20 bg-asphalt text-signal focus:ring-signal"
                {...register("consent")}
              />
              <span>
                Согласен на обработку персональных данных и понимаю, что точная стоимость зависит от осмотра и
                объёма работ.
              </span>
            </label>
            {errors.consent ? <p className="field-error">{errors.consent.message}</p> : null}

            <input type="hidden" value="landing" {...register("source")} />

            <button type="submit" className="btn btn-primary cta-gsap w-full sm:w-auto" disabled={isSubmitting}>
              <Send className="h-4 w-4" aria-hidden="true" />
              {isSubmitting ? "Отправляем..." : "Отправить в сервис"}
            </button>

            {submitState ? (
              <p
                className={
                  submitState.type === "success"
                    ? "rounded-md border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm leading-6 text-emerald-100"
                    : "rounded-md border border-red-400/25 bg-red-400/10 p-4 text-sm leading-6 text-red-100"
                }
                role="status"
                aria-live="polite"
              >
                {submitState.message}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}

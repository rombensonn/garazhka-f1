import { z } from "zod";

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined));

const baseLeadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Укажите имя минимум из 2 символов")
    .max(80, "Имя слишком длинное"),
  phone: z
    .string()
    .trim()
    .min(7, "Укажите телефон")
    .max(32, "Телефон слишком длинный")
    .regex(/^[\d\s()+\-]+$/, "Телефон может содержать цифры, пробелы, +, -, скобки"),
  car: optionalText,
  problem: z
    .string()
    .trim()
    .min(10, "Опишите проблему минимум в 10 символов")
    .max(1400, "Описание слишком длинное"),
  preferredTime: optionalText,
  source: z.literal("landing").default("landing"),
});

export const leadFormSchema = baseLeadSchema.extend({
  consent: z
    .boolean()
    .refine((value) => value, "Нужно согласие на обработку персональных данных"),
  website: z.string().optional().default(""),
});

export const leadApiSchema = baseLeadSchema.extend({
  consent: z.boolean().optional().default(false),
  website: z.string().optional().default(""),
});

export const publicLeadSchema = leadApiSchema.omit({ website: true });

export type LeadInput = z.infer<typeof leadApiSchema>;
export type PublicLeadInput = z.infer<typeof publicLeadSchema>;

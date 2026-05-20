export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://garazhka-f1.ru";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const MAPS_URL = "https://yandex.ru/maps/-/CPsPFC0f";
export const PRIMARY_PHONE = "+7 (901) 519-39-93";
export const PHONE_NUMBERS = [
  "+7 (901) 519-39-93",
  "+7 (992) 777-52-52",
  "+7 (495) 979-39-93",
] as const;

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function sitePath(path: string) {
  if (!BASE_PATH || !path.startsWith("/")) {
    return path;
  }

  return `${BASE_PATH}${path}`;
}

export function absoluteSiteUrl(path: string) {
  return `${SITE_URL.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatMoscowDate(date = new Date()) {
  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Moscow",
  }).format(date);
}

export const services = [
  {
    title: "Основное обслуживание",
    items: ["замена масла", "базовое сервисное обслуживание", "полное сервисное обслуживание", "предрейсовый техосмотр"],
  },
  {
    title: "Ходовая и тормозная система",
    items: ["ремонт ходовой части", "ремонт тормозной системы", "ремонт рулевых реек", "ремонт карданных валов"],
  },
  {
    title: "Двигатель и топливная система",
    items: ["ремонт двигателя", "ремонт топливной системы", "чистка и ремонт форсунок", "промывка инжектора"],
  },
  {
    title: "КПП и АКПП",
    items: ["ремонт КПП", "ремонт АКПП"],
  },
  {
    title: "Электрика и оборудование",
    items: ["ремонт стартеров", "ремонт генераторов", "установка парктроника", "сигнализация"],
  },
  {
    title: "Выхлопная система и сварка",
    items: ["ремонт выхлопной системы", "сварочные работы", "ремонт глушителя"],
  },
  {
    title: "Кузовные работы",
    items: ["кузовной ремонт", "антикор"],
  },
] as const;

export const flatServices = services.flatMap((group) => group.items);

import type { Metadata, Viewport } from "next";
import "./globals.css";
import { absoluteSiteUrl, SITE_URL, sitePath } from "@/lib/utils";

const title =
  "Гаражка F1 — индустриальный автосервис в Химках | Слесарка, кузов, сварка";
const description =
  "Гаражка F1 в Химках: диагностика, слесарные работы, ремонт ходовой, КПП, АКПП, выхлопной системы, кузовные и сварочные работы. Запись на осмотр по телефону или через форму.";
const heroImage = absoluteSiteUrl("/industrial/hero-service-bay.png");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Гаражка F1",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Гаражка F1",
    title,
    description,
    images: [
      {
        url: heroImage,
        width: 1680,
        height: 920,
        alt: "Гаражка F1 — индустриальный автосервис в Химках",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [heroImage],
  },
  icons: {
    icon: sitePath("/favicon.ico"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080B0F",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

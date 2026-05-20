import { faqItems } from "@/components/FAQ";
import { flatServices, MAPS_URL, PHONE_NUMBERS, SITE_URL } from "@/lib/utils";

export function SeoJsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["AutoRepair", "LocalBusiness"],
        "@id": `${SITE_URL}/#business`,
        name: "Гаражка F1",
        url: SITE_URL,
        image: `${SITE_URL}/industrial/hero-service-bay.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "микрорайон Планерная, 2",
          addressLocality: "Химки",
          addressCountry: "RU",
        },
        areaServed: {
          "@type": "City",
          name: "Химки",
        },
        telephone: PHONE_NUMBERS,
        hasMap: MAPS_URL,
        paymentAccepted: "Cash, Credit Card",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.3",
          reviewCount: "54",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "10:00",
            closes: "20:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday", "Sunday"],
            opens: "10:00",
            closes: "18:00",
          },
        ],
        makesOffer: flatServices.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service,
          },
        })),
        sameAs: [MAPS_URL],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}

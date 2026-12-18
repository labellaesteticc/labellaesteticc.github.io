import { business } from "../data/business";
import { categories, services } from "../data/services";

export interface BusinessJsonLd {
  "@context": "https://schema.org";
  "@type": "BeautySalon";
  "@id": string;
  name: string;
  url: string;
  telephone: string;
  address: Record<string, string>;
  areaServed: { "@type": "Place"; name: string };
  sameAs: string[];
  hasOfferCatalog: {
    "@type": "OfferCatalog";
    name: string;
    itemListElement: unknown[];
  };
  potentialAction: {
    "@type": "ReserveAction";
    name: string;
    target: string;
  };
  openingHoursSpecification?: unknown[];
  image?: string;
}

/**
 * BeautySalon descreve estética sem sugerir consultório médico.
 * Endereço completo, horário, nota e reviews só entram quando existirem dados confirmados.
 */
export function buildJsonLd(): BusinessJsonLd {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: business.location.city,
    addressRegion: business.location.state,
    addressCountry: business.location.country,
  };

  if (business.location.streetAddress) {
    address.streetAddress = business.location.streetAddress;
  }
  if (business.location.postalCode) {
    address.postalCode = business.location.postalCode;
  }

  const data: BusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${business.siteUrl}/#negocio`,
    name: business.name,
    url: `${business.siteUrl}/`,
    telephone: `+${business.phoneE164}`,
    address,
    areaServed: {
      "@type": "Place",
      name: business.location.display,
    },
    sameAs: [business.instagramUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços",
      itemListElement: services.map((service, index) => {
        const category = categories.find((item) => item.id === service.categoryId);
        const offer: Record<string, unknown> = {
          "@type": "Offer",
          url: business.bookingUrl,
          itemOffered: {
            "@type": "Service",
            name: service.name,
            serviceType: category?.title ?? service.name,
            areaServed: business.location.display,
          },
        };

        if (service.priceCents != null) {
          offer.price = (service.priceCents / 100).toFixed(2);
          offer.priceCurrency = "BRL";
        }

        return {
          "@type": "ListItem",
          position: index + 1,
          item: offer,
        };
      }),
    },
    potentialAction: {
      "@type": "ReserveAction",
      name: "Agendar online",
      target: business.bookingUrl,
    },
  };

  if (business.hours.specification?.length) {
    data.openingHoursSpecification = business.hours.specification.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.dayOfWeek,
      opens: slot.opens,
      closes: slot.closes,
    }));
  }

  const seoImage = business.seo.image;
  if (seoImage && (seoImage.src.startsWith("https://") || seoImage.src.startsWith("/"))) {
    data.image = new URL(seoImage.src, `${business.siteUrl}/`).href;
  }

  return data;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

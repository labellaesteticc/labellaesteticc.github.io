import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { business } from "../src/data/business";
import { faq } from "../src/data/faq";
import { categories, services } from "../src/data/services";
import { readAdsSendTo, readMeasurementId, trackEvent } from "../src/lib/analytics";
import { formatPriceBRL } from "../src/lib/format";
import { buildJsonLd } from "../src/lib/schema";
import { buildServiceWhatsAppUrl, buildWhatsAppUrl, serviceInquiryMessage } from "../src/lib/whatsapp";

const confirmed = [
  ["drenagem-linfatica-pos-operatorio-mama", "Drenagem Linfática Pós-Operatório (Mama)", "1h30", 8000, "pos-operatorio"],
  ["drenagem-linfatica", "Drenagem Linfática", "1h", 7000, "pos-operatorio"],
  ["aplicacao-de-medicamentos", "Aplicação de Medicamentos", "30 min", 4000, "pos-operatorio"],
  ["aplicacao-de-medicamentos-drenomodeladora", "Aplicação de Medicamentos + Drenomodeladora", "1h", 6500, "pos-operatorio"],
  ["clareamento-peeling-mar-morto", "Clareamento Peeling do Mar Morto", "2h", 18000, "facial"],
  ["enzima-na-papada", "Enzima na Papada", "2h", 15000, "facial"],
  ["carboxiterapia-papada", "Carboxiterapia Papada", "30 min", 8000, "facial"],
  ["enzima-pro-xylane", "Enzima Pró-Xylane", "1h", 8000, "facial"],
  ["depilacao-feminina-linha-do-umbigo", "Depilação Feminina Linha do Umbigo", "30 min", 1500, "depilacao"],
  ["depilacao-masculina-barba", "Depilação Masculina Barba", "40 min", 5000, "depilacao"],
] as const;

describe("WhatsApp", () => {
  it("monta a URL com encodeURIComponent e sem espaços crus", () => {
    const message = "Olá! Vim pelo site da La Bella e quero saber mais sobre Drenagem Linfática Pós-Operatório.";
    const url = buildWhatsAppUrl("+55 21 96742-0135", message);

    expect(url).toBe(`https://wa.me/5521967420135?text=${encodeURIComponent(message)}`);
    expect(url).toContain("P%C3%B3s-Operat%C3%B3rio");
    expect(url).not.toContain(" ");
  });

  it("codifica caracteres reservados da mensagem", () => {
    const url = buildWhatsAppUrl("5521967420135", "A & B");
    expect(url).toContain(encodeURIComponent("A & B"));
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toBe("A & B");
  });

  it("recusa telefone vazio ou curto", () => {
    expect(() => buildWhatsAppUrl("", "Oi")).toThrow();
    expect(() => buildWhatsAppUrl("123", "Oi")).toThrow();
  });

  it("gera a mensagem contextual de cada serviço", () => {
    const name = "Drenagem Linfática Pós-Operatório (Mama)";
    const url = buildServiceWhatsAppUrl(name);
    const message = serviceInquiryMessage(business.shortName, name);

    expect(message).toBe(
      "Olá! Vim pelo site da La Bella e quero saber mais sobre Drenagem Linfática Pós-Operatório (Mama).",
    );
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toBe(message);
    expect(url.startsWith("https://wa.me/5521967420135?text=")).toBe(true);
  });
});

describe("serviços", () => {
  it("mantém os atendimentos confirmados e aceita itens novos válidos", () => {
    expect(services.length).toBeGreaterThanOrEqual(confirmed.length);

    for (const [id, name, duration, priceCents, categoryId] of confirmed) {
      expect(services.find((service) => service.id === id)).toMatchObject({
        name,
        duration,
        priceCents,
        categoryId,
      });
    }
  });

  it("não tem id repetido e aponta para categoria existente", () => {
    const ids = services.map((service) => service.id);
    expect(new Set(ids).size).toBe(ids.length);

    const categoryIds = new Set(categories.map((category) => category.id));
    expect(categoryIds.size).toBe(categories.length);

    for (const service of services) {
      expect(service.name.trim().length).toBeGreaterThan(0);
      expect(service.duration.trim().length).toBeGreaterThan(0);
      expect(categoryIds.has(service.categoryId)).toBe(true);
      if (service.priceCents != null) {
        expect(Number.isInteger(service.priceCents)).toBe(true);
        expect(service.priceCents).toBeGreaterThan(0);
      }
      const url = buildServiceWhatsAppUrl(service.name);
      expect(url).toContain(encodeURIComponent(service.name));
    }
  });

  it("tem um grupo em destaque e não trata a lista como catálogo fechado no texto", () => {
    expect(categories.some((category) => category.featured)).toBe(true);
    expect(categories.filter((category) => !category.featured).length).toBeGreaterThan(0);
  });
});

describe("negócio", () => {
  it("usa só dados confirmados de contato, local e agendamento", () => {
    expect(`${business.shortName} ${business.descriptor}`).toBe(business.name);
    expect(business.bookingUrl).toBe("https://online.maapp.com.br/labellaestetic");
    expect(business.phoneDisplay).toBe("+55 21 96742-0135");
    expect(business.phoneE164).toBe("5521967420135");
    expect(business.instagramUrl).toBe("https://www.instagram.com/labellaesteticc");
    expect(business.location.display).toBe("Saracuruna, Duque de Caxias — RJ");
    expect(business.location.streetAddress).toBeNull();
    expect(business.location.mapEmbedUrl).toBeNull();
    expect(business.hours.specification).toBeNull();
    expect(business.profile.formation).toBeNull();
    expect(business.profile.registry).toBeNull();
    expect(business.profile.experience).toBeNull();
    expect(business.hero.image?.src).toBe("/images/logo-la-bella-transparente.webp");
    expect(business.logo?.src).toBe("/images/simbolo-la-bella.webp");
    expect(business.messages.general).toBe(
      "Olá! Vim pelo site da La Bella e gostaria de mais informações.",
    );
  });

  it("prepara SEO local sem inventar autoridade", () => {
    expect(business.seo.title).toBe(
      "La Bella Estética Avançada e Pós-Operatório | Saracuruna",
    );
    expect(business.seo.description.length).toBeLessThanOrEqual(160);
    const description = business.seo.description.toLowerCase();
    expect(description).toContain("estética avançada");
    expect(description).toContain("pós-operatório");
    expect(description).toContain("saracuruna");
    expect(description).toContain("duque de caxias");
    expect(description).toMatch(/agend/);
  });

  it("mantém a URL canônica alinhada ao Astro e ao robots", () => {
    const root = new URL("..", import.meta.url);
    const config = readFileSync(new URL("astro.config.mjs", root), "utf8");
    const robots = readFileSync(new URL("public/robots.txt", root), "utf8");
    expect(config).toContain(business.siteUrl);
    expect(robots).toContain(`${business.siteUrl}/sitemap-index.xml`);
  });

  it("responde as dúvidas combinadas sem endereço completo", () => {
    expect(faq.map((item) => item.question)).toEqual([
      "Como faço para agendar?",
      "Vocês atendem em domicílio?",
      "Onde fica a La Bella?",
      "Como saber quais horários estão disponíveis?",
      "Tenho dúvidas sobre pós-operatório. Posso falar antes de agendar?",
    ]);
    const blob = JSON.stringify({ business, services, faq });
    expect(blob).not.toContain("Belizário");
    expect(blob).not.toContain("Rua ");
  });
});

describe("schema", () => {
  it("descreve um salão de estética sem dado clínico ou comercial inventado", () => {
    const json = buildJsonLd();
    expect(json["@type"]).toBe("BeautySalon");
    expect(json.name).toBe(business.name);
    expect(json.telephone).toBe("+5521967420135");
    expect(json.sameAs).toContain(business.instagramUrl);
    expect(json.address).not.toHaveProperty("streetAddress");
    expect(json).not.toHaveProperty("openingHoursSpecification");
    expect(json).not.toHaveProperty("aggregateRating");
    expect(json).not.toHaveProperty("review");
    expect(json).not.toHaveProperty("priceRange");
    expect(json.hasOfferCatalog.itemListElement).toHaveLength(services.length);
    expect(json.potentialAction.target).toBe(business.bookingUrl);

    const serialized = JSON.stringify(json);
    expect(serialized).not.toContain("Belizário");
    expect(serialized).not.toContain("MedicalClinic");
    expect(serialized).toContain('"price":"80.00"');
    expect(serialized).toContain('"priceCurrency":"BRL"');
  });
});

describe("formato e analytics", () => {
  it("formata centavos em real", () => {
    expect(formatPriceBRL(8000).replace(/\s/g, " ")).toBe("R$ 80,00");
    expect(formatPriceBRL(1500).replace(/\s/g, " ")).toBe("R$ 15,00");
  });

  it("ignora IDs ausentes ou inválidos", () => {
    expect(readMeasurementId(undefined)).toBeNull();
    expect(readMeasurementId("")).toBeNull();
    expect(readMeasurementId("UA-123456")).toBeNull();
    expect(readMeasurementId("<script>")).toBeNull();
    expect(readMeasurementId("G-ABC1234")).toBe("G-ABC1234");
    expect(readAdsSendTo(undefined, undefined)).toBeNull();
    expect(readAdsSendTo("G-ABC1234", "rotulo")).toBeNull();
    expect(readAdsSendTo("AW-123456", "rotulo_1")).toBe("AW-123456/rotulo_1");
  });

  it("não quebra o evento quando não há window nem tag", () => {
    expect(() => trackEvent({ event: "click_whatsapp" })).not.toThrow();
    expect(() => trackEvent({ event: "click_booking", service: "Drenagem Linfática" })).not.toThrow();
  });
});

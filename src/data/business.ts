import type { ImageAsset, OpeningHours } from "./types";

const shortName = "La Bella";
const locationDisplay = "Saracuruna, Duque de Caxias — RJ";

/**
 * Dados confirmados da La Bella.
 * Endereço completo, expediente, formação e registro ficam nulos
 * até a proprietária confirmar. Não preencher com suposição.
 */
export const business = {
  name: `${shortName} Estética Avançada & Pós-Operatório`,
  shortName,
  descriptor: "Estética Avançada & Pós-Operatório",
  siteUrl: "https://labellaesteticc.github.io",
  locale: "pt-BR",
  ogLocale: "pt_BR",
  instagramHandle: "@labellaesteticc",
  instagramUrl: "https://www.instagram.com/labellaesteticc",
  phoneDisplay: "+55 21 96742-0135",
  phoneE164: "5521967420135",
  bookingUrl: "https://online.maapp.com.br/labellaestetic",
  bookingProvider: "MinhaAgenda",
  messages: {
    general: `Olá! Vim pelo site da ${shortName} e gostaria de mais informações.`,
  },
  hero: {
    eyebrow: "Estética avançada",
    headline: "Um atendimento acolhedor para estética e cuidado no pós-operatório.",
    serviceModesNote: "Atendimento em clínica e em domicílio.",
    /** Foto real da profissional ou do espaço. Enquanto for null, o hero usa as imagens provisórias. */
    portrait: null as ImageAsset | null,
    image: {
      src: "/images/logo-la-bella-transparente.webp",
      alt: "Logotipo da La Bella",
      width: 1349,
      height: 1169,
    },
  },
  logo: {
    src: "/images/simbolo-la-bella.webp",
    alt: "",
    width: 199,
    height: 159,
  },
  location: {
    neighborhood: "Saracuruna",
    city: "Duque de Caxias",
    state: "RJ",
    country: "BR",
    regionCode: "BR-RJ",
    placeName: "Saracuruna, Duque de Caxias",
    display: locationDisplay,
    shortDisplay: "Saracuruna · Duque de Caxias — RJ",
    streetAddress: null as string | null,
    postalCode: null as string | null,
    mapEmbedUrl: null as string | null,
  },
  hours: {
    note: "Consulte os horários disponíveis no agendamento online.",
    specification: null as OpeningHours[] | null,
  },
  profile: {
    paragraphs: [
      "Cuidado, acolhimento e atenção em cada atendimento.",
      `A ${shortName} atua com estética avançada e cuidados no pós-operatório, com atendimento em clínica e também em domicílio em ${locationDisplay}.`,
    ],
    portrait: null as ImageAsset | null,
    formation: null as string | null,
    registry: null as string | null,
    experience: null as string | null,
  },
  homeCare: {
    enabled: true,
    title: "Atendimento em domicílio",
    paragraphs: ["A disponibilidade é confirmada pelo WhatsApp."],
    cta: "Consultar atendimento pelo WhatsApp",
    message: `Olá! Vim pelo site da ${shortName} e quero consultar o atendimento em domicílio.`,
  },
  closing: {
    title: "Seu próximo cuidado pode começar agora.",
    text: "Agende seu horário ou converse com a La Bella.",
  },
  seo: {
    title: "La Bella Estética Avançada e Pós-Operatório | Saracuruna",
    description:
      "Estética avançada e pós-operatório em Saracuruna, Duque de Caxias. Veja serviços da La Bella e agende online ou fale pelo WhatsApp.",
    image: null as ImageAsset | null,
  },
};

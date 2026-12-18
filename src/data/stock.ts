/**
 * IMAGENS PROVISÓRIAS
 * Substituir pelas imagens oficiais da La Bella antes da versão final definitiva.
 * Troque os caminhos `/images/stock/` por `/images/client/` sem alterar os componentes.
 *
 * Não são fotos da Vanessa, de clientes reais nem da clínica.
 * Origem: arquivos genéricos já preparados em `public/images/01`–`04`, otimizados para WebP.
 */

export interface StockPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  temporary: true;
}

export const stock = {
  hero: {
    src: "/images/stock/hero-treatment.webp",
    alt: "Atendimento estético facial em ambiente profissional",
    width: 1400,
    height: 1750,
    temporary: true,
  },
  clinic: {
    src: "/images/stock/clinic-room.webp",
    alt: "Ambiente de atendimento estético",
    width: 1400,
    height: 1050,
    temporary: true,
  },
  facial: {
    src: "/images/stock/facial-treatment.webp",
    alt: "Procedimento estético facial",
    width: 1100,
    height: 1244,
    temporary: true,
  },
  body: {
    src: "/images/stock/body-treatment.webp",
    alt: "Atendimento corporal em ambiente de estética",
    width: 1200,
    height: 1500,
    temporary: true,
  },
  wellness: {
    src: "/images/stock/wellness-detail.webp",
    alt: "Ambiente ilustrativo de estética, com plantas e produtos",
    width: 1200,
    height: 900,
    temporary: true,
  },
} as const satisfies Record<string, StockPhoto>;

/** Recorte provisório por card. Só usa o pacote já existente em /images/stock/. */
export interface StockFrame {
  image: StockPhoto;
  objectPosition: string;
  zoom?: number;
}

/**
 * Cada arquivo entra no máximo duas vezes na página.
 * Há 5 fotos e 14 encaixes (mosaico, cards e Sobre); os cards sem `image`
 * não repetem uma terceira cópia.
 */
export const categoryFrames: Record<string, readonly (StockFrame | null)[]> = {
  "pos-operatorio": [
    { image: stock.body, objectPosition: "center 72%" },
    { image: stock.hero, objectPosition: "center 28%" },
    null,
    null,
  ],
  facial: [
    { image: stock.facial, objectPosition: "center 22%" },
    { image: stock.hero, objectPosition: "center 68%" },
    null,
    null,
  ],
  depilacao: [
    { image: stock.wellness, objectPosition: "92% 42%", zoom: 2.6 },
    { image: stock.wellness, objectPosition: "70% 28%", zoom: 2.6 },
  ],
};

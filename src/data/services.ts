import type { Service, ServiceCategory } from "./types";

/**
 * Catálogo parcial. A lista real é maior.
 * Para publicar um serviço novo, acrescente um item em `services`.
 * Se precisar de outro grupo, acrescente a categoria correspondente.
 */
export const catalogCopy = {
  title: "Alguns dos serviços disponíveis",
  intro: "Conheça alguns dos atendimentos disponíveis na La Bella.",
} as const;

export const categories: ServiceCategory[] = [
  {
    id: "pos-operatorio",
    title: "Pós-operatório e drenagem",
    navLabel: "Pós-operatório",
    featured: true,
    intro:
      "Cuidado no pós-operatório e sessões de drenagem. A duração e o valor de cada atendimento estão abaixo, para consultar antes de agendar.",
  },
  {
    id: "facial",
    title: "Facial e papada",
    featured: false,
  },
  {
    id: "depilacao",
    title: "Depilação",
    featured: false,
  },
];

export const services: Service[] = [
  {
    id: "drenagem-linfatica-pos-operatorio-mama",
    name: "Drenagem Linfática Pós-Operatório (Mama)",
    duration: "1h30",
    priceCents: 8000,
    categoryId: "pos-operatorio",
  },
  {
    id: "drenagem-linfatica",
    name: "Drenagem Linfática",
    duration: "1h",
    priceCents: 7000,
    categoryId: "pos-operatorio",
  },
  {
    id: "aplicacao-de-medicamentos",
    name: "Aplicação de Medicamentos",
    duration: "30 min",
    priceCents: 4000,
    categoryId: "pos-operatorio",
  },
  {
    id: "aplicacao-de-medicamentos-drenomodeladora",
    name: "Aplicação de Medicamentos + Drenomodeladora",
    duration: "1h",
    priceCents: 6500,
    categoryId: "pos-operatorio",
  },
  {
    id: "clareamento-peeling-mar-morto",
    name: "Clareamento Peeling do Mar Morto",
    duration: "2h",
    priceCents: 18000,
    categoryId: "facial",
  },
  {
    id: "enzima-na-papada",
    name: "Enzima na Papada",
    duration: "2h",
    priceCents: 15000,
    categoryId: "facial",
  },
  {
    id: "carboxiterapia-papada",
    name: "Carboxiterapia Papada",
    duration: "30 min",
    priceCents: 8000,
    categoryId: "facial",
  },
  {
    id: "enzima-pro-xylane",
    name: "Enzima Pró-Xylane",
    duration: "1h",
    priceCents: 8000,
    categoryId: "facial",
  },
  {
    id: "depilacao-feminina-linha-do-umbigo",
    name: "Depilação Feminina Linha do Umbigo",
    duration: "30 min",
    priceCents: 1500,
    categoryId: "depilacao",
  },
  {
    id: "depilacao-masculina-barba",
    name: "Depilação Masculina Barba",
    duration: "40 min",
    priceCents: 5000,
    categoryId: "depilacao",
  },
];

export function getServicesByCategory(categoryId: string): Service[] {
  return services.filter((service) => service.categoryId === categoryId);
}

export function getFeaturedCategories(): ServiceCategory[] {
  return categories.filter((category) => category.featured);
}

export function getRegularCategories(): ServiceCategory[] {
  return categories.filter((category) => !category.featured);
}

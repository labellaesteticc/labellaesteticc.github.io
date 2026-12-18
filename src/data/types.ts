export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface OpeningHours {
  /** Texto visível, por exemplo "segunda a sexta". */
  label: string;
  /** Valores Schema.org, por exemplo "https://schema.org/Monday". */
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  /** Rótulo curto para o menu, quando o título da seção for longo. */
  navLabel?: string;
  featured: boolean;
  intro?: string;
}

export interface Service {
  id: string;
  name: string;
  /** Duração como informada pelo cliente, por exemplo "1h30". */
  duration: string;
  /** Centavos. Null quando o valor ainda não for público. */
  priceCents: number | null;
  categoryId: string;
  /** Só preencher com texto confirmado. Sem descrição técnica inventada. */
  description?: string;
}

export interface FaqAction {
  type: "booking" | "whatsapp" | "homeCare";
  label: string;
  message?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  action?: FaqAction;
}

export interface NavItem {
  href: string;
  label: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
}

/**
 * Depoimentos autorizados pela cliente.
 * A seção fica oculta enquanto a lista estiver vazia.
 * Não inventar avaliação, nota ou nome.
 */
export const testimonials: Testimonial[] = [];

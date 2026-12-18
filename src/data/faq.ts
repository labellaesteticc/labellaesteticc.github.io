import { business } from "./business";
import type { FaqItem } from "./types";

export const faq: FaqItem[] = [
  {
    id: "como-agendar",
    question: "Como faço para agendar?",
    answer: "Pelo botão de agendamento online ou entrando em contato pelo WhatsApp.",
    action: { type: "booking", label: "Agendar online" },
  },
  {
    id: "atendimento-domicilio",
    question: "Vocês atendem em domicílio?",
    answer: "Sim. A disponibilidade deve ser confirmada pelo WhatsApp.",
    action: { type: "homeCare", label: "Consultar atendimento pelo WhatsApp" },
  },
  {
    id: "onde-fica",
    question: `Onde fica a ${business.shortName}?`,
    answer: `Em ${business.location.display}.`,
  },
  {
    id: "horarios-disponiveis",
    question: "Como saber quais horários estão disponíveis?",
    answer: "Os horários disponíveis aparecem no agendamento online.",
    action: { type: "booking", label: "Abrir agendamento online" },
  },
  {
    id: "duvidas-pos-operatorio",
    question: "Tenho dúvidas sobre pós-operatório. Posso falar antes de agendar?",
    answer: "Sim. Você pode falar pelo WhatsApp antes de agendar.",
    action: {
      type: "whatsapp",
      label: "Falar no WhatsApp",
      message: `Olá! Vim pelo site da ${business.shortName} e tenho dúvidas sobre pós-operatório.`,
    },
  },
];

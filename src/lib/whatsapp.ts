import { business } from "../data/business";

export function serviceInquiryMessage(shortName: string, serviceName: string): string {
  return `Olá! Vim pelo site da ${shortName} e quero saber mais sobre ${serviceName}.`;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(digits)) {
    throw new Error("Telefone ausente ou inválido para WhatsApp.");
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(serviceName: string): string {
  return buildWhatsAppUrl(
    business.phoneE164,
    serviceInquiryMessage(business.shortName, serviceName),
  );
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(business.phoneE164, business.messages.general);
}

import { site } from '../data/site';

export function buildTelUrl(): string {
  return `tel:+${site.whatsappNumber}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

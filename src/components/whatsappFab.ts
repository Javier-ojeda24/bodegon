import { h, externalLink } from '../lib/dom';
import { site } from '../data/site';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { ICON_WA, icon } from './ui';

export function whatsappFab(): HTMLElement {
  const a = externalLink(buildWhatsAppUrl(site.messages.reserve), 'wa', icon(ICON_WA));
  a.setAttribute('aria-label', 'Reservar por WhatsApp');
  return h('div', {}, a);
}

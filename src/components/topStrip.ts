import { h, externalLink } from '../lib/dom';
import { site } from '../data/site';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function topStrip(): HTMLElement {
  return h('div', { class: 'strip', id: 'top' },
    h('span', {}, site.stripHours),
    h('span', { class: 'contact' },
      externalLink(buildWhatsAppUrl(), 'wa-link', 'WhatsApp'),
      ' ',
      h('a', { class: 'tel-link', href: 'tel:+' + site.whatsappNumber }, site.phoneDisplay),
    ),
  );
}

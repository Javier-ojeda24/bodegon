import { h } from '../lib/dom';
import { nights, ticket } from '../data/events';
import { site } from '../data/site';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { flourish, photoSlot, waButton } from './ui';

export function promo(): HTMLElement {
  return h('div', { class: 'promo-wrap lt' },
    h('aside', { class: 'promo', 'aria-label': 'Promo de jueves y viernes' },
      h('span', { class: 'lb' }, 'Promo de jueves y viernes'),
      h('div', {}, h('h3', {}, 'Napo con fritas XL ', h('b', {}, 'para 3 o 4')), h('small', {}, 'Consultá vigencia y condiciones por WhatsApp.')),
      h('div', { class: 'pct' }, 'MEGA', h('br'), 'PROMO', h('small', {}, 'consultá vigencia')),
    ),
  );
}

export function shows(): HTMLElement {
  const col = (c: (typeof ticket.columns)[number]): HTMLElement => {
    const d = h('div', {}, h('h4', {}, c.title), h('ul', {}, ...c.items.map((i) => h('li', {}, i))));
    if ('extraTitle' in c) {
      d.append(h('h4', { class: 'again' }, c.extraTitle), h('ul', {}, ...c.extraItems.map((i) => h('li', {}, i))));
    }
    return d;
  };
  const tk = h('article', { class: 'ticket', 'aria-labelledby': 't1' },
    h('div', { class: 'tmain' },
      flourish('tl'),
      h('span', { class: 'tk' }, ticket.kicker),
      h('h3', { id: 't1' }, ticket.title),
      h('span', { class: 'sc' }, ticket.script),
      h('div', { class: 'menu' }, ...ticket.columns.map(col)),
      h('div', { class: 'ex' }, h('span', {}, h('b', {}, ticket.extras[0])), h('span', {}, ticket.extras[1])),
    ),
    h('div', { class: 'stub' },
      h('div', { class: 'dt' }, ticket.date, h('small', {}, ticket.dateSub)),
      h('div', { class: 'hr' }, ticket.until),
      h('p', { class: 'sn' }, ticket.stubNote),
      waButton(site.messages.ticket, ticket.cta, 'btn cream block'),
    ),
  );
  const cards = nights.map((n) =>
    h('article', { class: n.gold ? 'night gold' : 'night' },
      photoSlot(n.photo, n.alt, n.title),
      h('div', { class: 'tx' }, h('h3', {}, n.title), h('p', {}, n.text), h('span', { class: 'sc' }, n.script)),
    ),
  );
  return h('section', { class: 'sec dark shows grain', id: 'shows', 'aria-labelledby': 'h-shows' },
    h('div', { class: 'head' },
      h('div', {}, h('span', { class: 'eyebrow' }, 'Shows y noches'), h('h2', { id: 'h-shows' }, 'Cenar, bailar ', h('em', {}, 'y brindar.'))),
      h('p', {}, 'Música en vivo, animación y mesas largas. Reservá con tiempo, que las noches se llenan.'),
    ),
    tk,
    h('div', { class: 'nights' }, ...cards),
    h('p', { class: 'note-row' }, 'Consultá próximas fechas por ',
      h('a', { href: buildWhatsAppUrl(site.messages.shows), target: '_blank', rel: 'noopener noreferrer' }, 'WhatsApp'),
      ' o en ',
      h('a', { href: site.instagramUrl, target: '_blank', rel: 'noopener noreferrer' }, 'nuestro Instagram'),
      '.'),
  );
}

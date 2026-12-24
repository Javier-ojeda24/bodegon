import { h, externalLink } from '../lib/dom';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { site } from '../data/site';
import { ICON_CLOCK, ICON_PIN, icon, photoSlot, waButton } from './ui';

function stickerLink(): HTMLElement {
  const a = externalLink(buildWhatsAppUrl(site.messages.takeaway), 'stk d', h('div', {}, 'Delivery', h('small', {}, 'pedí por WhatsApp')));
  a.setAttribute('aria-label', 'Delivery, pedí por WhatsApp (delivery y para llevar)');
  return a;
}

export function hero(): HTMLElement {
  const fr = (cls: string, slot: HTMLElement): HTMLElement => {
    slot.classList.add('fr', cls);
    return slot;
  };
  const collage = h('div', { class: 'collage' },
    fr('a', photoSlot('ravioles', 'Ravioles de calabaza en cazuela con salsa roja sobre mantel a cuadros', 'Ravioles de calabaza', true)),
    fr('b', photoSlot('mesa-amigos', 'Mesa larga de amigos y familia brindando', 'Brindis en mesa larga', true)),
    fr('c', photoSlot('papas-cheddar-huevo', 'Papas fritas con cheddar y huevo frito', 'Papas con cheddar y huevo', true)),
    stickerLink(),
    h('div', { class: 'stk s', 'aria-hidden': 'true' }, h('div', {}, 'Show en vivo', h('small', {}, 'fines de semana'))),
  );
  const fact = (path: string, text: string): HTMLElement => h('span', {}, icon(path), text);
  return h('section', { class: 'hero grain', 'aria-labelledby': 'h1' },
    h('div', {},
      h('span', { class: 'kick' }, 'Reservas · Delivery'),
      h('h1', { id: 'h1' }, 'Comida ', h('em', {}, 'casera,'), ' rica\u00a0y abundante.'),
      h('span', { class: 'hand' }, 'Bodegón | Parrilla en Del Viso, Pilar'),
      h('p', { class: 'lead' }, 'Reservá tu mesa para el almuerzo, la cena show o el cumple. Si preferís quedarte en casa, también hacemos delivery y para llevar.'),
      h('div', { class: 'cta' },
        waButton(site.messages.reserve, 'Reservar mesa →'),
        h('a', { class: 'btn ghost', href: '#carta' }, 'Ver la carta'),
      ),
      h('div', { class: 'facts' },
        fact(ICON_PIN, `${site.street}, Del Viso, Pilar`),
        fact(ICON_CLOCK, 'Mediodías de martes a domingo · Noches de jueves a sábado'),
      ),
    ),
    collage,
  );
}

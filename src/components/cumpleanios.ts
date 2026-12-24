import { h } from '../lib/dom';
import { site } from '../data/site';
import { photoSlot, waButton } from './ui';

export function cumpleanios(): HTMLElement {
  const fr = photoSlot('salon', 'Salón de La Clarita con manteles rosas y rojos', 'El salón de La Clarita');
  fr.classList.add('fr');
  return h('section', { class: 'cumple grain', id: 'cumples', 'aria-labelledby': 'h-cumple' },
    h('div', {},
      h('span', { class: 'eyebrow' }, 'Cumpleaños'),
      h('h2', { id: 'h-cumple' }, 'Vení a festejar tu cumple con nosotros'),
      h('span', { class: 'hand' }, 'Tenemos varias propuestas para ofrecerte'),
      h('p', { class: 't' }, 'Salón con mesas para todos, show y música en vivo para que el festejo no pare. Contanos cuántos son y armamos la propuesta.'),
      h('div', { class: 'chips' }, h('span', {}, 'Show y música en vivo'), h('span', {}, 'Propuestas a medida'), h('span', {}, 'Mesas para grupos')),
      waButton(site.messages.birthday, `Escribinos al ${site.phoneSpaced}`, 'btn cream'),
    ),
    fr,
  );
}

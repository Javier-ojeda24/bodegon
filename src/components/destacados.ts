import { h } from '../lib/dom';
import { destacados } from '../data/menu';
import { photoSlot } from './ui';

export function destacadosSection(): HTMLElement {
  const cards = destacados.map((d) => {
    const cap = h('div', { class: 'cap' }, h('h3', {}, d.title), h('p', {}, d.text));
    if (d.note) cap.append(h('span', { class: 'note' }, d.note));
    return h('article', { class: `card ${d.cls}` },
      d.tag ? h('span', { class: 'tag' }, d.tag) : null,
      photoSlot(d.photo, d.alt, d.title),
      cap,
    );
  });
  return h('section', { class: 'sec lt', id: 'destacados', 'aria-labelledby': 'h-dest' },
    h('div', { class: 'head' },
      h('div', {}, h('span', { class: 'eyebrow' }, 'Los favoritos'), h('h2', { id: 'h-dest' }, 'Lo que ', h('em', {}, 'se pide.'))),
      h('p', {}, 'Platos de bodegón, bien servidos y para compartir. Estos son los que más ven pasar los de la mesa de al lado.'),
    ),
    h('div', { class: 'bento' }, ...cards),
  );
}

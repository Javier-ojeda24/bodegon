import { h, svg, externalLink } from '../lib/dom';
import { site } from '../data/site';
import { photoSlot } from './ui';

export function momentos(): HTMLElement {
  const fr = photoSlot('corchos', 'Caja de vidrio con corchos de botellas y el cartel No guardamos corchos, coleccionamos momentos', 'Nuestra caja de corchos');
  fr.classList.add('fr');
  const igIcon = svg('<svg class="g" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>');
  const tile = (k: 'jarra-argentina' | 'mesa-amigos' | 'empanadas-fritas', c: string): HTMLElement => photoSlot(k, '', c);
  return h('section', { class: 'sec lt', id: 'momentos', 'aria-labelledby': 'h-mom' },
    h('div', { class: 'moments' },
      h('div', { class: 'big' }, fr),
      h('div', {},
        h('span', { class: 'eyebrow' }, 'Momentos'),
        h('h2', { class: 'sr' }, 'Momentos'),
        h('blockquote', { id: 'h-mom' }, 'No guardamos corchos, ', h('em', {}, 'coleccionamos momentos.')),
        h('span', { class: 'by' }, 'cada mesa deja el suyo en la caja'),
      ),
    ),
    h('div', { class: 'ig' },
      igIcon,
      h('p', {}, `${site.followers} amigos nos siguen en ${site.instagramHandle}`, h('small', {}, 'Mirá los platos, los shows y las promos del momento.')),
      h('div', { class: 'tiles', 'aria-hidden': 'true' }, tile('jarra-argentina', 'Jarra'), tile('mesa-amigos', 'Mesa'), tile('empanadas-fritas', 'Empanadas')),
    ),
    h('p', { class: 'ig-cta' }, externalLink(site.instagramUrl, 'btn dark sm', 'Seguinos en Instagram ↗')),
  );
}

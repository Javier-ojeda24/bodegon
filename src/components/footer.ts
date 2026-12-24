import { h, externalLink } from '../lib/dom';
import { site } from '../data/site';
import { logo } from './ui';

export function footer(): HTMLElement {
  return h('footer', {},
    h('a', { class: 'brand', href: '#top', 'aria-label': `${site.name}, volver arriba` }, logo(), h('span', {}, site.shortName, h('small', {}, site.tagline))),
    externalLink(site.instagramUrl, 'ig2', `Instagram ${site.instagramHandle} ↗`),
    h('small', {}, `© ${site.name} · ${site.street}, Del Viso, Pilar`),
  );
}

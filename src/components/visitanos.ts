import { h, svg, externalLink } from '../lib/dom';
import { site } from '../data/site';
import { buildTelUrl } from '../lib/whatsapp';
import { flourish, waButton } from './ui';

const MAP = `<svg class="m" viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa estilizado con la ubicación en ${site.street}, Del Viso" focusable="false">
    <rect width="600" height="460" fill="#e8dcc0"/>
    <g stroke="#f7efe0" stroke-width="22" stroke-linecap="round" fill="none"><path d="M-10 120H610"/><path d="M-10 330H610"/><path d="M150-10V470"/><path d="M430-10V470"/></g>
    <g stroke="#d8c8a4" stroke-width="12" stroke-linecap="round" fill="none"><path d="M290-10V470"/><path d="M-10 225H610"/></g>
    <path d="M-10 420C150 380 360 440 610 380" stroke="#7d2630" stroke-width="16" fill="none" opacity=".25"/>
    <g fill="#cdb98c"><rect x="40" y="150" width="90" height="60" rx="8"/><rect x="170" y="150" width="100" height="60" rx="8"/><rect x="310" y="40" width="100" height="60" rx="8"/><rect x="450" y="150" width="110" height="60" rx="8"/><rect x="40" y="250" width="90" height="60" rx="8"/><rect x="450" y="250" width="110" height="60" rx="8"/><rect x="310" y="350" width="100" height="60" rx="8"/></g>
    <circle cx="290" cy="225" r="46" fill="rgba(125,38,48,.22)"/><circle cx="290" cy="225" r="16" fill="#7d2630" stroke="#232220" stroke-width="5"/>
   </svg>`;

export function visitanos(): HTMLElement {
  const table = h('table', {},
    h('caption', { class: 'sr' }, 'Horarios de atención'),
    h('tbody', {}, ...site.hours.map((r) => {
      const td = h('td', {});
      r.times.forEach((t, i) => { if (i) td.append(h('br')); td.append(t); });
      return h('tr', {}, h('th', { scope: 'row' }, r.label), td);
    })),
  );
  const info = h('div', { class: 'info lt' },
    flourish('tr'),
    h('h3', {}, site.name),
    h('address', {}, site.street, h('br'), site.locality),
    table,
    h('div', { class: 'tags' }, h('span', {}, 'Reservas'), waButton(site.messages.takeaway, 'Delivery y para llevar', 'tag-link'), h('span', {}, 'Show en vivo'), h('span', {}, 'Cumpleaños')),
    h('div', { class: 'tels' },
      waButton(site.messages.reserve, 'WhatsApp ' + site.phoneDisplay, 'tel'),
      h('a', { class: 'tel', href: buildTelUrl() }, 'Llamar ' + site.phoneDisplay),
    ),
    waButton(site.messages.reserve, 'Reservar mesa →', 'btn block'),
  );
  const map = h('div', { class: 'map' },
    svg(MAP),
    h('div', { class: 'pinlabel' }, site.street, h('br'), h('small', {}, 'Del Viso · Pilar')),
    h('div', { class: 'cta' }, externalLink(site.mapsUrl, 'btn cream sm', 'Cómo llegar ↗')),
  );
  return h('section', { class: 'sec dark grain', id: 'visitanos', 'aria-labelledby': 'h-vis' },
    h('div', { class: 'head' },
      h('div', {}, h('span', { class: 'eyebrow' }, 'Visitanos'), h('h2', { id: 'h-vis' }, 'Guardá tu ', h('em', {}, 'mesa.'))),
      h('p', {}, 'Los fines de semana se llena: reservá con tiempo por WhatsApp.'),
    ),
    h('div', { class: 'visit' }, info, map),
  );
}

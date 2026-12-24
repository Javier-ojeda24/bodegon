import { h } from '../lib/dom';
import { carta as sections, categoryPhotos, type MenuItem, type MenuSection } from '../data/menu';
import { photos } from '../data/photos';
import { site } from '../data/site';
import { formatPrice } from '../lib/format';
import { parseCartaHash } from '../lib/cartaHash';
import { flourish, waButton } from './ui';

function itemRow(item: MenuItem): HTMLElement {
  const prices = h('span', { class: 'it-prices' },
    ...item.prices.map((p) =>
      h('span', { class: 'pr' },
        p.label ? h('small', {}, p.label) : null,
        h('b', {}, formatPrice(p.amount)),
        item.note ? h('small', { class: 'unit' }, item.note) : null,
      ),
    ),
  );
  return h('li', { class: 'it' },
    h('span', { class: 'it-name' }, item.name, item.detail ? h('small', {}, item.detail) : null),
    h('span', { class: 'it-dots', 'aria-hidden': 'true' }),
    prices,
  );
}

function catPhoto(s: MenuSection): HTMLElement | null {
  const cp = categoryPhotos[s.id];
  if (!cp) return null;
  const img = h('img', { src: photos[cp.key], alt: cp.alt, loading: 'lazy', decoding: 'async', width: 800, height: 600 });
  img.addEventListener('error', () => {
    img.hidden = true;
  });
  return h('figure', { class: 'ph cat-ph' }, img);
}

function panel(s: MenuSection, active: boolean): HTMLElement {
  return h('div', {
    class: 'tabpanel', role: 'tabpanel', id: `panel-${s.id}`, 'aria-labelledby': `tab-${s.id}`, tabindex: 0, hidden: !active,
  },
    catPhoto(s),
    h('div', { class: 'cat-body' },
      s.note ? h('p', { class: 'sec-note' }, s.note) : null,
      h('ul', { class: 'items' }, ...s.items.map(itemRow)),
    ),
  );
}

export function carta(): HTMLElement {
  const tabs = sections.map((s, i) =>
    h('button', {
      class: 'chip', type: 'button', role: 'tab', id: `tab-${s.id}`, 'aria-controls': `panel-${s.id}`,
      'aria-selected': String(i === 0), tabindex: i === 0 ? 0 : -1,
    }, s.title),
  );
  const panels = sections.map((s, i) => panel(s, i === 0));
  const tablist = h('div', { class: 'tablist', role: 'tablist', 'aria-label': 'Categorías de la carta' }, ...tabs);

  const ids = sections.map((s) => s.id);
  const select = (idx: number, focus: boolean, userAction = true): void => {
    tabs.forEach((t, i) => {
      const on = i === idx;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tabs[idx].focus();
    if (userAction) {
      tabs[idx].scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
      history.replaceState(null, '', `#carta-${ids[idx]}`);
    }
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => select(i, false)));
  tablist.addEventListener('keydown', (e) => {
    const cur = tabs.findIndex((t) => t === document.activeElement);
    if (cur < 0) return;
    let next = cur;
    if (e.key === 'ArrowRight') next = (cur + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (cur - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    select(next, true);
  });

  const root = h('section', { class: 'pz lt', id: 'carta', 'aria-labelledby': 'h-carta' },
    h('div', { class: 'board grain' },
      flourish('tl'), flourish('tr'), flourish('bl'), flourish('br'),
      h('span', { class: 'eyebrow' }, 'La carta'),
      h('h2', { id: 'h-carta' }, 'Todo lo que ', h('em', {}, 'hay.')),
      tablist,
      h('div', { class: 'panels' }, ...panels),
      h('div', { class: 'foot' },
        h('p', {}, 'Precios en pesos argentinos, sujetos a modificación.'),
        waButton(site.messages.takeaway, 'Pedí por WhatsApp'),
      ),
    ),
  );
  // #carta-<id>: activate that tab and bring the carta into view (no scroll jump on user clicks).
  const fromHash = (scroll: boolean): void => {
    const id = parseCartaHash(location.hash, ids);
    const wanted = id ?? (location.hash.startsWith('#carta-') ? ids[0] : null);
    if (wanted === null) return;
    select(ids.indexOf(wanted), false, false);
    if (scroll) root.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  fromHash(false);
  if (parseCartaHash(location.hash, ids)) requestAnimationFrame(() => root.scrollIntoView({ block: 'start', behavior: 'instant' }));
  window.addEventListener('hashchange', () => fromHash(true));

  return root;
}

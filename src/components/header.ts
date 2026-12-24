import { h } from '../lib/dom';
import { site } from '../data/site';
import { logo, waButton } from './ui';

export function header(): HTMLElement {
  const brand = h('a', { class: 'brand', href: '#top', 'aria-label': `${site.name}, inicio` },
    logo('Logo La Clarita, Bodegón Parrilla'),
    h('span', {}, site.shortName, h('small', {}, site.tagline)),
  );
  const btn = h('button', {
    class: 'menu-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'nav-main', 'aria-label': 'Abrir menú',
  }, h('span', { class: 'bars', 'aria-hidden': 'true' }), h('span', { class: 'menu-txt' }, 'Menú'));
  const nav = h('nav', { id: 'nav-main', 'aria-label': 'Principal' },
    h('a', { href: '#carta' }, 'La carta'),
    h('a', { href: '#shows' }, 'Shows y eventos'),
    h('a', { href: '#cumples' }, 'Cumpleaños'),
    h('a', { href: '#visitanos' }, 'Visitanos'),
    waButton(site.messages.reserve, 'Reservar mesa', 'btn sm'),
  );

  const setOpen = (open: boolean): void => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      btn.focus();
    }
  });
  return h('header', { class: 'top' }, brand, btn, nav);
}

import { h } from '../lib/dom';

const words = ['Comida casera', 'Rica', 'Abundante', 'Parrilla', 'Show en vivo', 'Cumpleaños', 'Delivery'];

export function marquee(): HTMLElement {
  const track = h('div', {}, ...[...words, ...words].map((w) => h('span', {}, w)));
  const strip = h('div', { class: 'marq', 'aria-hidden': 'true' }, track);
  // WCAG 2.2.2: the moving strip can be paused. The strip itself stays decorative (aria-hidden).
  const btn = h('button', { class: 'marq-btn', type: 'button', 'aria-pressed': 'false' }, 'Pausar animación');
  btn.addEventListener('click', () => {
    const paused = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(paused));
    btn.textContent = paused ? 'Reanudar animación' : 'Pausar animación';
    strip.classList.toggle('paused', paused);
  });
  return h('div', { class: 'marq-wrap' }, strip, btn);
}

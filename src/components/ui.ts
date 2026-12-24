import { h, svg, externalLink } from '../lib/dom';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { photos, type PhotoKey } from '../data/photos';

/** Gingham frame + lazy image. If the image fails the frame (and caption) stays. */
export function photoSlot(key: PhotoKey, alt: string, caption: string, eager = false): HTMLElement {
  const img = h('img', {
    src: photos[key],
    alt,
    loading: eager ? 'eager' : 'lazy',
    fetchpriority: eager ? 'high' : undefined,
    decoding: 'async',
    width: 800,
    height: 600,
  });
  img.addEventListener('error', () => {
    img.hidden = true;
  });
  return h('figure', { class: 'ph' }, h('span', { class: 'lab', 'aria-hidden': 'true' }, caption), img);
}

export function waButton(message: string, label: string, cls = 'btn'): HTMLAnchorElement {
  return externalLink(buildWhatsAppUrl(message), cls, label);
}

export function logo(label?: string): SVGSVGElement {
  const el = svg(`<svg viewBox="0 0 100 100" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>
   <circle cx="50" cy="50" r="48" fill="#7d2630"/>
   <circle cx="50" cy="50" r="43" fill="none" stroke="#f3e9d8" stroke-width="1.6"/>
   <circle cx="50" cy="50" r="40" fill="none" stroke="#f3e9d8" stroke-width=".6"/>
   <g stroke="#f3e9d8" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M40 16l12 14M60 16L48 30"/><path d="M40 16v6M43 16v7M46 16v8"/><path d="M60 16c3 3 3 9 0 11"/></g>
   <text x="50" y="52" text-anchor="middle" font-family="Georgia,'Palatino Linotype',serif" font-weight="700" font-size="14" fill="#f3e9d8" textLength="66" lengthAdjust="spacingAndGlyphs">LA CLARITA</text>
   <line x1="22" y1="58" x2="78" y2="58" stroke="#f3e9d8" stroke-width=".8"/>
   <text x="50" y="68" text-anchor="middle" font-family="Georgia,serif" font-size="6.2" letter-spacing="1.8" fill="#f3e9d8">BODEGÓN | PARRILLA</text>
  </svg>`);
  return el;
}

export function flourish(pos: 'tl' | 'tr' | 'bl' | 'br'): SVGSVGElement {
  const el = svg(`<svg class="flo ${pos}" viewBox="0 0 60 60" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 58V24C3 12 12 3 24 3h34"/><path d="M11 58V30c0-10 9-19 19-19h28"/><path d="M20 20c6-6 14-2 12 4s-9 5-9 0"/><circle cx="3" cy="3" r="2.2" fill="currentColor"/></g></svg>`);
  return el;
}

export function icon(path: string): SVGSVGElement {
  return svg(`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`);
}

export const ICON_PIN = 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z';
export const ICON_CLOCK = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.400l4 2.300-.8 1.300L11 13V7z';
export const ICON_WA = 'M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.200 14.100c-.2.600-1.300 1.200-1.800 1.200-.5.100-1 .2-3.300-.7-2.800-1.200-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.300 0 .5l-.4.600-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.400-.2.600-.1l2 1c.3.100.5.200.5.300.1.300.1.800-.1 1.400z';

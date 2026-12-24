type Attrs = Record<string, string | number | boolean | undefined>;

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: (Node | string | null | undefined)[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    if (k === 'class') node.className = String(v);
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of children) if (c != null) node.append(c);
  return node;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

/** Builds an SVG fragment from trusted, static markup (never user input). */
export function svg(markup: string): SVGSVGElement {
  const wrap = document.createElementNS(SVG_NS, 'svg');
  wrap.innerHTML = markup;
  return wrap.firstElementChild as SVGSVGElement;
}

export function externalLink(
  href: string,
  className: string,
  ...children: (Node | string)[]
): HTMLAnchorElement {
  return h('a', { class: className, href, target: '_blank', rel: 'noopener noreferrer' }, ...children);
}

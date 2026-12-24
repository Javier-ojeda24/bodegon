// Single place that maps photo keys to files in public/img.
// To use real photos (.jpg), change EXT below: one line.
const EXT = 'svg';

const names = [
  'ravioles',
  'mesa-amigos',
  'papas-cheddar-huevo',
  'milanesa-pure',
  'osobuco-choclo',
  'empanadas-fritas',
  'napolitana-xl',
  'jarra-argentina',
  'salon',
  'corchos',
  'locro',
  'show-vivo',
  'cat-entradas',
  'cat-principales',
  'cat-guarnicion',
  'cat-pastas',
  'cat-milanesa-pizza',
  'cat-menu-infantil',
  'cat-pizzas',
  'cat-postres',
] as const;

export type PhotoKey = (typeof names)[number];

export const photos = Object.fromEntries(
  names.map((n) => [n, `${import.meta.env.BASE_URL}img/${n}.${EXT}`]),
) as Record<PhotoKey, string>;

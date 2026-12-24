import type { PhotoKey } from './photos';

export type Price = { label?: string; amount: number };
export type MenuItem = { name: string; detail?: string; prices: Price[]; note?: string };
export type MenuSection = { id: string; title: string; note?: string; items: MenuItem[] };

const one = (name: string, amount: number, detail?: string): MenuItem => ({
  name,
  ...(detail ? { detail } : {}),
  prices: [{ amount }],
});
const cg = (name: string, chica: number, grande: number): MenuItem => ({
  name,
  prices: [
    { label: 'chica', amount: chica },
    { label: 'grande', amount: grande },
  ],
});
const xl = (name: string, p1: number, pXl: number): MenuItem => ({
  name,
  prices: [
    { label: 'P/1', amount: p1 },
    { label: 'XL', amount: pXl },
  ],
});

export const carta: MenuSection[] = [
  {
    id: 'entradas',
    title: 'Entradas',
    items: [
      one('Papas fritas', 11000),
      one('Papas fritas con cheddar y panceta', 14000),
      one('Papas fritas a caballo', 14000),
      { name: 'Empanada de carne cortada a cuchillo, frita', prices: [{ amount: 3000 }], note: 'c/u' },
      one('Bastones de muzza con fileto (3)', 12000),
      one('Tequeños con dips de ali oli (3)', 12000),
      one('Provoleta', 12000),
      one('Provoleta La Clarita', 17000, 'rodaja de tomate, rúcula y ajo'),
      cg('Tortilla de papa con cebolla y morrón', 14000, 19500),
      cg('Tortilla de papa rellena con jamón y queso', 16500, 22500),
      cg('Tortilla de papa con salame', 16500, 22500),
      one('Tabla de fiambres para 2', 21000, 'jamón cocido, jamón crudo, salame, queso mdp, roquefort y aceitunas'),
      one('Fritada "La Clarita"', 33000, 'papas fritas, muzzarellitas, albóndigas con fileto, nuggets, bombas de papa y milanesitas'),
    ],
  },
  {
    id: 'principales',
    title: 'Principales',
    items: [
      one('Mila simple de pollo o de ternera', 18000),
      one('Mila napo de pollo o de ternera', 20000),
      one('Mila de pollo o ternera con fideos cremosos y crocante de jamón crudo', 29000),
      one('Osobuco al malbec en colchón de puré de papas', 29000),
      one('Ribs de cerdo a la barbacoa con fritas', 29000),
      one('Pastel de papas gratinado', 22000),
      one('Carne al horno con papas', 29000),
      one('Filet de merluza a la milanesa', 18000),
      one('Pollo grille', 18000),
      one('Pollo grille a la napolitana', 22000),
      one('Bife de chorizo', 29000),
      one('Matambre tiernizado a la pizza con fritas', 29000),
      one('Polenta cremosa con salsa bolognesa', 20000),
      one('Ensalada Caesar con pollo', 20000),
    ],
  },
  {
    id: 'guarnicion',
    title: 'Guarnición',
    items: [
      one('Puré de papas', 8000),
      one('Puré de calabaza', 8000),
      one('Puré mixto', 9000),
      one('Papas fritas', 9000),
      one('Papas al horno', 9000),
      cg('Ensalada de lechuga y tomate', 6000, 7500),
      cg('Ensalada mixta', 6500, 8000),
      cg('Ensalada de zanahoria y huevo', 6500, 8000),
      cg('Rúcula y parmesano', 7000, 9000),
      one('Fideos con manteca', 8000),
      one('Fideos al pesto', 8000),
    ],
  },
  {
    id: 'pastas',
    title: 'Pastas',
    note: 'Todas las pastas incluyen la salsa. Salsas: fileto, bolognesa, estofado, rosa o pesto.',
    items: [
      one('Sorrentinos de vacío y provoleta', 29000),
      one('Sorrentinos de jamón y queso', 25000),
      one('Raviolones de calabaza y muzza', 25000),
      one('Ñoquis de papa', 22000),
    ],
  },
  {
    id: 'milanesa-a-la-pizza',
    title: 'Milanesa a la pizza',
    note: 'La mila XL es para compartir: comen 3, pican 4. La mila puede ser de pollo o de ternera.',
    items: [
      xl('Mila napo con fritas', 29000, 49000),
      xl('Mila napo con fritas, cheddar, panceta y huevo frito', 32000, 52000),
      xl('Mila napo con jamón, tomate y pesto, con fritas', 32000, 63000),
      xl('Mila napo con jamón crudo y rúcula, con fritas', 33000, 64000),
      xl('Mila napo al roquefort con fritas', 32000, 64000),
      xl('Mila napo con jamón y morrón con fritas', 32000, 63000),
      xl('Mila con queso y aceitunas con fritas', 32000, 63000),
      xl('Mila napo a los 4 quesos con fritas', 33000, 65000),
    ],
  },
  {
    id: 'menu-infantil',
    title: 'Menú infantil',
    note: 'Para niños hasta 12 años.',
    items: [
      one('Ñoquis de papa con fileto, crema o rosa', 15000),
      one('Cintas con fileto, crema o rosa', 15000),
      one('Salchichas con puré', 15000),
      one('Nuggets de pollo con puré o fritas', 15000),
      one('Milanesa de pollo con puré o fritas', 15000),
    ],
  },
  {
    id: 'pizzas',
    title: 'Pizzas',
    items: [
      one('Muzzarella', 18000),
      one('Jamón y morrón', 20000),
      one('Rúcula y jamón crudo', 22000),
      one('Napolitana', 19000),
      one('Roquefort', 19000),
    ],
  },
  {
    id: 'postres',
    title: 'Postres',
    items: [
      one('Flan casero con crema o dulce de leche', 8000),
      one('Budín de pan con crema o dulce de leche', 8000),
      one('Adicional mixto (dulce de leche y crema)', 2000),
      one('Bombón escocés o almendrado', 7000),
      one('Brownie con helado y frutos rojos', 10000),
      one('Bocha de helado de crema americana', 3000),
      one('Don Pedro', 9000, 'bocha de crema americana + whisky + nueces'),
      one('Tiramisú "De la abuela"', 10000),
    ],
  },
];

export type CategoryPhoto = { key: PhotoKey; alt: string };

/** Menu section id -> illustration shown at the top of its panel in the carta. */
export const categoryPhotos: Record<string, CategoryPhoto> = {
  entradas: { key: 'cat-entradas', alt: 'Entradas para compartir: papas con cheddar, provoleta, tortilla de papa, tequeños y empanadas fritas' },
  principales: { key: 'cat-principales', alt: 'Plato a la parrilla: bife de chorizo con manteca de hierbas, papas fritas, ensalada y costillas' },
  guarnicion: { key: 'cat-guarnicion', alt: 'Guarniciones: puré de calabaza, puré de papas con manteca, ensalada mixta y papas al horno' },
  pastas: { key: 'cat-pastas', alt: 'Sorrentinos con salsa rosa, parmesano y albahaca, y un bowl de ñoquis con salsa roja' },
  'milanesa-a-la-pizza': { key: 'cat-milanesa-pizza', alt: 'Milanesa a la pizza XL sobre una tabla con montaña de papas fritas, para compartir' },
  'menu-infantil': { key: 'cat-menu-infantil', alt: 'Plato infantil: nuggets en forma de sonrisa con puré, salchicha, papas fritas y vaso de jugo' },
  pizzas: { key: 'cat-pizzas', alt: 'Pizza muzzarella en fuente metálica con una porción levantada y una napolitana al costado' },
  postres: { key: 'cat-postres', alt: 'Postres: flan casero con dulce de leche y crema, brownie con helado y frutos rojos, y un Don Pedro' },
};

export type Highlight = {
  cls: string;
  photo: PhotoKey;
  alt: string;
  title: string;
  text: string;
  tag?: string;
  note?: string;
};

export const destacados: Highlight[] = [
  { cls: 'k1', photo: 'milanesa-pure', alt: 'Milanesa con puré de calabaza y limón', title: 'Milanesa con puré', text: 'Puré de calabaza y un limón al costado. Abundante, como tiene que ser.', tag: 'El clásico', note: '¡no entra en el plato!' },
  { cls: 'k2', photo: 'ravioles', alt: 'Ravioles de calabaza en cazuela con salsa roja', title: 'Ravioles de calabaza', text: 'En cazuela, con salsa roja bien casera.' },
  { cls: 'k3', photo: 'osobuco-choclo', alt: 'Osobuco con choclo y papa', title: 'Osobuco', text: 'Con choclo y papa.' },
  { cls: 'k4', photo: 'papas-cheddar-huevo', alt: 'Papas fritas con cheddar y huevo frito', title: 'Papas al cheddar', text: 'Con huevo frito.' },
  { cls: 'k5', photo: 'empanadas-fritas', alt: 'Bandeja de empanadas fritas servida por el camarero', title: 'Empanadas fritas', text: 'Calentitas, a la bandeja.' },
  { cls: 'k6', photo: 'napolitana-xl', alt: 'Napolitana con papas fritas XL', title: 'Napolitana con fritas XL', text: 'Para uno con hambre o para compartir.' },
];

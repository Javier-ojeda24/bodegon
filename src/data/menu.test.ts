import { describe, expect, it } from 'vitest';
import { carta } from './menu';

const counts: Record<string, number> = {
  entradas: 13,
  principales: 14,
  guarnicion: 11,
  pastas: 4,
  'milanesa-a-la-pizza': 8,
  'menu-infantil': 5,
  pizzas: 5,
  postres: 8,
};

describe('carta', () => {
  it('has the expected sections in order with item counts', () => {
    expect(carta.map((s) => s.id)).toEqual(Object.keys(counts));
    for (const s of carta) expect(s.items.length, s.id).toBe(counts[s.id]);
  });
  it('every item has prices that are positive integers', () => {
    for (const s of carta)
      for (const i of s.items) {
        expect(i.prices.length, i.name).toBeGreaterThanOrEqual(1);
        for (const p of i.prices) {
          expect(Number.isInteger(p.amount), i.name).toBe(true);
          expect(p.amount, i.name).toBeGreaterThan(0);
        }
      }
  });
  it('every P/1 price is followed by a greater XL price', () => {
    let seen = 0;
    for (const s of carta)
      for (const i of s.items)
        i.prices.forEach((p, idx) => {
          if (p.label === 'P/1') {
            seen++;
            const next = i.prices[idx + 1];
            expect(next?.label, i.name).toBe('XL');
            expect(next!.amount, i.name).toBeGreaterThan(p.amount);
          }
        });
    expect(seen).toBe(8);
  });
});

// Independent fixture, written from README.md "Fuente de la carta" (client text) with the documented
// normalizations (22:500 -> 22500, ONDE -> o de, abbreviations expanded, stray "g" dropped, empanada c/u).
// Each price: amount, or [label, amount]. Names (without the optional detail) are compared ignoring case, quotes and commas.
type P = number | [string, number];
const norm = (t: string): string => t.toLowerCase().replace(/[“”",:]/g, '').replace(/\s+/g, ' ').trim();
const fixture: Record<string, [string, P[]][]> = {
  entradas: [
    ['Papas fritas', [11000]],
    ['Papas fritas con cheddar y panceta', [14000]],
    ['Papas fritas a caballo', [14000]],
    ['Empanada de carne cortada a cuchillo, frita', [3000]],
    ['Bastones de Muzza con fileto (3)', [12000]],
    ['Tequeños con dips de Ali Oli (3)', [12000]],
    ['Provoleta', [12000]],
    ['Provoleta La Clarita', [17000]],
    ['Tortilla de papa con cebolla y morrón', [['chica', 14000], ['grande', 19500]]],
    ['Tortilla de papa rellena con jamón y queso', [['chica', 16500], ['grande', 22500]]],
    ['Tortilla de papa con Salame', [['chica', 16500], ['grande', 22500]]],
    ['Tabla de fiambres para 2', [21000]],
    ['Fritada “La Clarita”', [33000]],
  ],
  principales: [
    ['Mila simple de pollo o de ternera', [18000]],
    ['Mila napo de pollo o de ternera', [20000]],
    ['Mila de pollo o ternera con fideos cremosos y crocante de jamón crudo', [29000]],
    ['Osobuco al malbec en colchón de puré de papas', [29000]],
    ['Ribs de cerdo a la barbacoa con fritas', [29000]],
    ['Pastel de papas gratinado', [22000]],
    ['Carne al horno con papas', [29000]],
    ['Filet de merluza a la milanesa', [18000]],
    ['Pollo grille', [18000]],
    ['Pollo grille a la napolitana', [22000]],
    ['Bife de chorizo', [29000]],
    ['Matambre tiernizado a la pizza con fritas', [29000]],
    ['Polenta cremosa con salsa bolognesa', [20000]],
    ['Ensalada caesar con pollo', [20000]],
  ],
  guarnicion: [
    ['Puré de papas', [8000]],
    ['Puré de calabaza', [8000]],
    ['Puré mixto', [9000]],
    ['Papas fritas', [9000]],
    ['Papas al horno', [9000]],
    ['Ensalada de lechuga y tomate', [['chica', 6000], ['grande', 7500]]],
    ['Ensalada mixta', [['chica', 6500], ['grande', 8000]]],
    ['Ensalada de zanahoria y huevo', [['chica', 6500], ['grande', 8000]]],
    ['Rúcula y parmesano', [['chica', 7000], ['grande', 9000]]],
    ['Fideos con manteca', [8000]],
    ['Fideos al pesto', [8000]],
  ],
  pastas: [
    ['Sorrentinos de vacío y provoleta', [29000]],
    ['Sorrentinos de jamón y queso', [25000]],
    ['Raviolones de calabaza y muzza', [25000]],
    ['Ñoquis de papa', [22000]],
  ],
  'milanesa-a-la-pizza': [
    ['Mila napo con fritas', [['P/1', 29000], ['XL', 49000]]],
    ['Mila napo con fritas, cheddar, panceta y huevo frito', [['P/1', 32000], ['XL', 52000]]],
    ['Mila napo con jamón, tomate y pesto con fritas', [['P/1', 32000], ['XL', 63000]]],
    ['Mila napo con jamón crudo y rúcula con fritas', [['P/1', 33000], ['XL', 64000]]],
    ['Mila napo al roquefort con fritas', [['P/1', 32000], ['XL', 64000]]],
    ['Mila napo con jamón y morrón con fritas', [['P/1', 32000], ['XL', 63000]]],
    ['Mila con queso y aceitunas con fritas', [['P/1', 32000], ['XL', 63000]]],
    ['Mila napo a los 4 quesos con fritas', [['P/1', 33000], ['XL', 65000]]],
  ],
  'menu-infantil': [
    ['Ñoquis de papa con fileto, crema o rosa', [15000]],
    ['Cintas con fileto, crema o rosa', [15000]],
    ['Salchichas con puré', [15000]],
    ['Nuggets de pollo con puré o fritas', [15000]],
    ['Milanesa de pollo con puré o fritas', [15000]],
  ],
  pizzas: [
    ['Muzzarella', [18000]],
    ['Jamón y morrón', [20000]],
    ['Rúcula y jamón crudo', [22000]],
    ['Napolitana', [19000]],
    ['Roquefort', [19000]],
  ],
  postres: [
    ['Flan casero con crema o dulce de leche', [8000]],
    ['Budín de pan con crema o dulce de leche', [8000]],
    ['Adicional mixto (dulce de leche y crema)', [2000]],
    ['Bombón escocés o almendrado', [7000]],
    ['Brownie con helado y frutos rojos', [10000]],
    ['Bocha de helado de crema americana', [3000]],
    ['Don Pedro', [9000]],
    ['Tiramisú “De la abuela”', [10000]],
  ],
};

describe('carta prices pinned to the client text', () => {
  it('fixture covers all 8 sections and 68 items', () => {
    expect(Object.keys(fixture)).toEqual(Object.keys(counts));
    expect(Object.values(fixture).flat().length).toBe(68);
  });
  for (const [id, expected] of Object.entries(fixture)) {
    it(`${id}: exact ordered item names and price amounts with labels`, () => {
      const section = carta.find((s) => s.id === id)!;
      const actual = section.items.map((i) => [
        norm(i.name),
        i.prices.map((p): P => (p.label ? [p.label, p.amount] : p.amount)),
      ]);
      expect(actual).toEqual(expected.map(([n, p]) => [norm(n), p]));
    });
  }
  it('the empanada is priced per unit (c/u)', () => {
    const e = carta.find((s) => s.id === 'entradas')!.items[3];
    expect(e.note).toBe('c/u');
  });
});

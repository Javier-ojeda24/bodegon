export const ticket = {
  kicker: 'Cena show · Fin de año',
  title: '¡Abrimos en año nuevo!',
  script: 'Recepción libre autoservicio, principal, postre y show',
  columns: [
    { title: 'Recepción', items: ['Lengua a la vinagreta', 'Tomate relleno', 'Huevo relleno', 'Vitel toné', 'Matambre arrollado', 'Pinchos caprese', 'Empanaditas de carne'] },
    { title: 'Principal', items: ['Costillar', 'Vacío', 'Chori', 'Morci'], extraTitle: 'Postre', extraItems: ['Escocés', 'Almendrado', 'Frutillas con crema'] },
    { title: 'Además', items: ['1 bebida chica por persona o 1 copa de vino', 'Mesa dulce', 'Show de animación participativo', 'Brindis y baile hasta las 03 hs'] },
  ],
  extras: ['Se reserva con seña del 50%.', 'Tolerancia de 20 minutos.'],
  date: '31/12',
  dateSub: '2026 · 20 HS',
  until: 'Hasta las 03 hs',
  stubNote: 'Cupos limitados. Escribinos y te confirmamos la mesa.',
  cta: 'Reservar con seña',
} as const;

export const nights = [
  { photo: 'show-vivo', alt: 'Show en vivo en el salón de La Clarita', title: 'Noche de Solas & Solos', text: 'Música y baile, una cena rica y pistas abiertas. Consultá el horario de cada noche. Venís con quien quieras, o sin nadie.', script: 'conocer gente, comer rico', gold: false },
  { photo: 'jarra-argentina', alt: 'Jarra de cerámica con la bandera argentina', title: 'Homenajes y cumbia', text: 'Tributos como el de Luis Miguel by Sebastián Martini, y noches de cumbia para bailar toda la noche.', script: 'sábados de música en vivo', gold: true },
  { photo: 'locro', alt: 'Locro servido en La Clarita', title: 'Fechas patrias con locro', text: 'Cada 25 de Mayo vuelve el mejor locro, con show en vivo, pastelitos y empanadas. Podés llevar tu táper.', script: '¡vuelve el locro!', gold: false },
] as const;

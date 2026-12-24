# Bodegón La Clarita

Sitio de una sola página para **Bodegón La Clarita** (Bodegón | Parrilla, Los Pensamientos 918, Del Viso, Pilar). Vite + TypeScript estricto, sin frameworks de UI.

## Cómo correrlo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # tsc --noEmit && vite build  (salida en dist/)
npm run preview  # sirve dist/ en local (puerto 4173)
npm test         # vitest run
```

`vite.config.ts` usa `base: './'`, así que `dist/` funciona desde cualquier ruta o subcarpeta.

## Deploy

Es un sitio estático: `npm run build` genera `dist/` (usa `base: './'`, funciona en cualquier ruta).

- **Vercel**: importar el repo (detecta Vite; `vercel.json` ya define build y salida `dist`).
- **Netlify**: importar el repo (`netlify.toml` define build `npm run build` y publish `dist`).
- **GitHub Pages**: publicar el contenido de `dist/` (o usar una Action de Pages con `npm ci && npm run build`).
- Node 20.19+ o 22.12+ (`.nvmrc` = 22).
- Al tener dominio: completar `og:image`, `og:url` y `canonical` en `index.html` (ver pendientes).

## Estructura

```
index.html                 título, meta, Open Graph, JSON-LD (Restaurant)
public/favicon.svg
public/img/*.svg           ilustraciones de ejemplo de los platos (placeholders)
src/main.ts                monta todas las secciones
src/components/            una función por sección + ui.ts (photoSlot, logo, íconos)
src/data/site.ts           nombre, dirección, teléfono, WhatsApp, Instagram, horarios, mensajes
src/data/menu.ts           la carta con precios + destacados ("Lo que se pide") + categoryPhotos (id de sección -> foto)
src/data/events.ts         cena show y noches recurrentes
src/data/photos.ts         mapa único clave de foto -> URL
src/lib/whatsapp.ts        buildWhatsAppUrl(message?)
src/lib/format.ts          formatPrice(amount) -> '$11.000'
src/lib/cartaHash.ts       parseCartaHash(hash, validIds) -> id de pestaña o null
src/styles/                tokens, base, layout, secciones y carta
```

## Cambiar datos

- **Teléfono / WhatsApp / horarios / Instagram / mensajes prellenados:** `src/data/site.ts` (`whatsappNumber`, `phoneDisplay`, `hours`, `stripHours`, `messages`). Los horarios del JSON-LD están en `index.html` (actualizarlos a mano también).
- **Carta y precios:** `src/data/menu.ts`. Los precios son enteros en pesos (`19500`). Un ítem con dos precios usa `label` (`chica`/`grande`, o `P/1`/`XL`). `npm test` verifica cantidades por sección, que cada `P/1` vaya seguido de un `XL` mayor y que nombres y precios (con etiquetas) de las 8 secciones coincidan con el texto del cliente (si cambiás un plato o precio a propósito, actualizá los conteos y el fixture en `src/data/menu.test.ts`).
- **Cena show y noches:** `src/data/events.ts`.

## Cambiar las imágenes de ejemplo por fotos reales

Las imágenes de `public/img/*.svg` son **ilustraciones de ejemplo / placeholders**: hay que reemplazarlas por fotos reales del bodegón.

1. Copiá las fotos a `public/img/` con los mismos nombres en `.jpg`:
   - Sitio general: `ravioles`, `mesa-amigos`, `papas-cheddar-huevo`, `milanesa-pure`, `osobuco-choclo`, `empanadas-fritas`, `napolitana-xl`, `jarra-argentina`, `salon`, `corchos`, `locro`, `show-vivo`.
   - Una por categoría de la carta (también ilustraciones de ejemplo / placeholders, 800×600): `cat-entradas`, `cat-principales`, `cat-guarnicion`, `cat-pastas`, `cat-milanesa-pizza`, `cat-menu-infantil`, `cat-pizzas`, `cat-postres`.
2. En `src/data/photos.ts` cambiá **una sola línea**: `const EXT = 'svg';` por `const EXT = 'jpg';`. Los tests de URLs de fotos aceptan `svg`, `jpg`, `jpeg`, `png` o `webp`, así que ese cambio no rompe `npm test`.

Si una imagen no carga, se oculta y queda el marco de mantel a cuadros.

### Imagen por categoría de la carta

Cada pestaña de la carta muestra su imagen (`img/cat-*.svg`): a la izquierda en escritorio (>900 px, ~34 % del ancho, 4:3) y como banner arriba (máx. ~200 px de alto, `object-fit: cover`) en pantallas angostas. El mapa id de sección -> clave de foto + texto alternativo está en `categoryPhotos` (`src/data/menu.ts`); las claves y URLs, en `src/data/photos.ts`. Si agregás una sección a la carta, agregá su entrada en `categoryPhotos` (`npm test` lo verifica). Los 8 paneles siguen en el DOM y las imágenes usan `loading="lazy"`.

## Fuente de la carta

Datos reales pasados por el cliente. Texto crudo tal como lo pegó el cliente en el chat, sin editar (precios en pesos):

```text
ENTRADAS:
Papas fritas.        $11.000
Papas fritas con cheddar y panceta  $14.000
Papas fritas a caballo.    $14.000
Empanada de carne cortada a cuchillo,frita$3.000
Bastones de Muzza con fileto (3)  $12.000
Tequeños con dips de Ali Oli (3)   $12.000
Provoleta.  $12.000
Provoleta La Clarita: rodaja de tom,rúcula y ajo  $17.000
Tortilla de papa con ceb y morr chica: $14.000 grande: $19.500
Tortilla de papa rellena c/ j y q chica: $16.500 grande: $22.500
Tortilla de papa con Salamin chica: $16.500 grande: $22:500
Tabla de fiambres p/2: jamon cocido, jamón crudo, Salamin, queso mdp, roquefort y aceitunas $21.000
Fritada “La Clarita”: papas fritas, muzzarellitas,albóndigas c/fileto, nuggets, bombas de papa y milanesitas $33.000

PRINCIPALES:
Mila simple de pollo o de ternera.  $18.000
Mila napo de pollo o de ternera.  $20.000
Mila de pollo o ternera con fideos cremosos y crocante de jamón crudo.  $29.000
Osobuco al malbec en colchón de puré de papas $29.000 g
Ribs de cerdo a la barbacoa con fritas $29.000
Pastel de papas gratinado.  $22.000
Carne al horno con papas.  $29.000
Filet de merluza a la milanesa.  $18.000
Pollo grille.  $18.000
Pollo grille a la napolitana.  $22000
Bife de chorizo.  $29.000
Matambre tiernizado a la pizza con fritas $29.000
Polenta cremosa con salsa bolognesa.  $20.000
Ensalada caesar con pollo.  $20.000

GUARNICIÓN:
Puré de papas.  $8.000
Puré de calabaza.  $8.000
Puré mixto.  $9000
Papas fritas.  $9.000
Papas al horno.  $9000
Ensalada de L y T  chica: $6.000 grande: $7500
Ensalada mixta chica   $6.500 grande: $8.000
Ens de zan y huevo chica: $6.500 grande: $8.000
Rúcula y parmesano chica:$7.000 grande:$9.000
Fideos con manteca.  $8.000
Fideos al pesto.  $8.000

PASTAS:
Sorrentinos de vacío y provoleta.  $29.000
Sorrentinos de jamón y queso.  $25.000
Raviolones de calabaza y muzza   $25.000
Ñoquis de papa.  $22.000
(Todas las pastas incluyen las salsa)
SALSAS:  FILETO- BOLOGNESA- ESTOFADO- ROSA- PESTO

MILANESA A LA PIZZA:
Mila napo con fritas P/1:  $29.000      XL: $49.000
Mila napo c/fritas, cheddar, panceta y huevo frito c/ fritas: P/1: $32:000. XL: $52.000
Mila napo c/ jamón, tom y pesto c/ fritas  P/1: $32.000  XL: $63.000
Mila napo c/ j crudo y rúcula c/fritas P/1: $33.000 XL: $64.000
Mila napo al roquefort c/fritas P/1: $32.000.      XL: $64.000
Mila napo c/jamón y morron c/fritas P/1 $32.000 XL $63.000
Mila c/queso y aceitunas c/fritas P/1 $32.000 XL$63.000
Mila napo a los 4 quesos c/fritas P/1:  $33.000  XL $65.000
(LA MILA XL ES PARA COMPARTIR, comen 3 , pican 4)
LA MILA PUEDE SER DE POLLO ONDE TERNERA

MENÚ INFANTIL (niños hasta 12 años)
Ñoquis de papa c/ fileto, crema o rosa.  $15.000
Cintas con fileto, crema o rosa.  $15.000
Salchichas con puré.  $15.000
Nuggets de pollo con puré o fritas.  $15.000
Milanesa de pollo con puré o fritas.  $15.000

PIZZAS:
Muzzarella.  $18.000
Jamón y morron.  20.000
Rúcula y jamón crudo.  $22.000
Napolitana.  $19.000
Roquefort.  $19.000

POSTRES:
Flan casero/crema o ddl   $8.000
Budín de pan c/crema o ddl.  $8.000
Adicional mixto (dulce de leche y crema).$2.000
Bombón escocés o almendrado.  $7.000
Brownie c/helado y frutos rojos.  $10.000
Bocha de helado de crema americana.  $3.000
Don Pedro: bocha de crema americana + whisky + nueces.  $9.000
Tiramisú “De la abuela” (consultar)   $10.000
```

Respuestas posteriores del cliente: la empanada es $3.000 por unidad, «Pollo grille» se escribe así y el tiramisú está disponible.

Normalizaciones aplicadas:

- `$22:500` -> `22500`.
- `ONDE` -> `o de`.
- ddl = dulce de leche; ens = ensalada; zan = zanahoria; L y T = lechuga y tomate; j y q = jamón y queso; ceb y morr = cebolla y morrón; Salamin = salame; tom = tomate.
- Una `g` suelta después de un precio era ruido y se descartó.
- `Pollo grille` queda escrito así (confirmado por el cliente).
- La empanada ($3.000) es **por unidad** (`c/u`) y el Tiramisú está disponible (ambos confirmados por el cliente).

## Pendientes de confirmar con el cliente

De `design/bodegon-la-clarita/00-datos.html`:

- Promo MEGA PROMO (Napo con fritas XL para 3/4, jueves y viernes): vigencia; en la web va sin precio ni porcentaje.
- Cena show 31/12: vigencia y cupos (el año 2026 está confirmado).
- Lunes cerrado e inclusión de feriados en el horario del domingo.
- Reseñas de Google (4,6 / ~217): no se muestran hasta confirmarlas.
- Platos de la pizarra de prensa (parrillada para dos, guiso de lentejas, etc.): la nueva carta los reemplaza; confirmar que la carta está completa.
- Dominio, mapa real de Google Maps y link de reservas (el mapa es ilustrativo; "Cómo llegar" abre Google Maps).
- Fechas de próximos shows (la web no inventa fechas; solo el 31/12).
- Precios del Día del Padre y locro ($10.000) vistos antes: no se usan.

Confirmado por el cliente: la cena show es el **31/12/2026** y los **2.730 seguidores** de Instagram. Delivery y "para llevar" son **el mismo servicio** (el mensaje de WhatsApp dice "delivery o para llevar").

Nuevos:

- **Fecha de validez de los precios** (la carta dice "sujetos a modificación", sin fecha).
- **TODO (necesita dominio y una foto real):** `og:image`, `og:url` y `<link rel="canonical">` no están en `index.html` a propósito: requieren el dominio final y una foto real. `og:type`, `og:locale`, `og:site_name` y `twitter:card` ya están.
- **Fotos reales** de los platos y del salón (hoy son ilustraciones de ejemplo).
- **Logo:** es una recreación en SVG; reemplazar por el archivo original del cliente (`logo()` en `src/components/ui.ts`, `public/favicon.svg`).

## Decisiones de diseño

- **Tipografías:** no se cargan fuentes web (sin assets de red), así que los stacks son robustos para Windows, Android e iOS (`src/styles/tokens.css`):
  - Script (acento): `"Segoe Script", "Bradley Hand", "Snell Roundhand", "Apple Chancery", cursive`.
  - Póster / condensada (solo la tarjeta de promo): `"Haettenschweiler", "Arial Narrow Bold", "Roboto Condensed", "Arial Narrow", sans-serif` con `font-stretch: condensed`; la tarjeta usa columnas flexibles y `overflow-wrap: anywhere` para que una fuente de reemplazo más ancha no recorte.
  - Los **precios de la carta no usan la tipografía script**: serif (`--display`) en negrita con `tabular-nums`.
- **Colores:** un solo bordó (`--bord` #7d2630, también en el logo), tres tintes de texto (`--on-dark`, `--on-dark-muted`, `--on-light-muted`), dorado para acentos y amarillo póster (`--poster-yel`) solo para la promo. El texto chico sobre bordó/carbón cumple 4,5:1.
- **Sombras duras, rotaciones y copy con "¡…!"** se mantienen por decisión del cliente.
- **Carta con link por pestaña:** al elegir una pestaña la URL pasa a `#carta-<id>` (`history.replaceState`, sin salto). Al cargar la página o ante `hashchange`, `#carta-pastas` activa esa pestaña y lleva a la carta; un id desconocido (`#carta-xxx`) deja Entradas. `#carta` solo, u otras anclas, no cambian la pestaña. El parseo vive en `src/lib/cartaHash.ts` (con tests).
- **Ancho máximo:** el contenido se centra a 1440 px (`--gutter`); los fondos siguen a sangre.

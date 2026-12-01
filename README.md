# Pokédex — Prueba técnica

Aplicación web que lista Pokémon obtenidos de [PokéAPI](https://pokeapi.co/), con
paginación de 10 elementos y filtros combinables por nombre y generación.

## Stack

- [Next.js 16](https://nextjs.org/) con App Router y Server Components
- TypeScript en modo estricto
- Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com/) (Radix)
- [nuqs](https://nuqs.dev/) para el estado de los filtros en la URL
- [Biome](https://biomejs.dev/) para lint y formato
- [Vitest](https://vitest.dev/) para las pruebas unitarias
- npm como gestor de paquetes

## Requisitos

- Node.js `>= 22`

## Puesta en marcha

```bash
npm install
npm run dev
```

La aplicación queda disponible en <http://localhost:3000>.

### Scripts

| Script               | Descripción                                      |
| -------------------- | ------------------------------------------------ |
| `npm run dev`        | Servidor de desarrollo                           |
| `npm run build`      | Build de producción                              |
| `npm run start`      | Sirve el build de producción                     |
| `npm run lint`       | Verifica lint y formato con Biome                |
| `npm run lint:fix`   | Aplica las correcciones y el formato de Biome    |
| `npm test`           | Ejecuta las pruebas una vez                      |
| `npm run test:watch` | Ejecuta las pruebas en modo watch                |

## Funcionalidad

- Listado de Pokémon con imagen, número de Pokédex, nombre, generación y
  habilidades.
- Paginación fija de 10 Pokémon por página (1.025 especies → 103 páginas), con
  números de página cercanos a la actual y puntos suspensivos.
- Filtro por nombre (parcial, sin distinguir mayúsculas ni tildes).
- Filtro por generación, con las generaciones obtenidas desde la API.
- Filtros combinables: ambos se aplican a la vez.
- Estado de carga con skeletons, estado de error con reintento y estado vacío
  cuando ningún Pokémon coincide.
- Diseño adaptable a computadoras, tablets y celulares.
- Toda la interfaz está en español.

## Interfaz

La estética busca una Pokédex moderna y minimalista, sin sacrificar legibilidad:

- Tipografía **Inter** (cargada con `next/font`).
- Rojo de marca `#DC3545` para acciones principales y acentos.
- Fondo general `#F5F6F8`, contenedores blancos y bordes `#E2E8F0`.
- Texto principal `#171B26`.
- Encabezado con Pokébola dibujada en SVG (también usada como favicon) y el
  subtítulo "Explorá el universo Pokémon".
- Cada generación tiene una etiqueta con color suave propio, así se reconoce de
  un vistazo sin competir con el rojo de marca.
- Las filas tienen más aire interno, hover discreto y las habilidades se
  muestran como etiquetas.
- En pantallas chicas la tabla se convierte en tarjetas apiladas para evitar el
  scroll horizontal.
- El paginado muestra números cercanos a la página actual (con puntos
  suspensivos) en lugar de listar las 103 páginas.

Las imágenes son los artworks oficiales que devuelve PokéAPI
(`sprites.other["official-artwork"]`), con el sprite clásico como respaldo. Se
muestran con `next/image` en modo `unoptimized` porque son archivos pequeños y
ya vienen desde `raw.githubusercontent.com`, declarado en `next.config.ts`.

## Decisiones técnicas

### Datos reales y generaciones dinámicas

No hay una lista de generaciones ni de Pokémon escrita en el código. Al armar la
página se consulta `GET /generation?limit=100` y luego el detalle de cada
generación, de donde salen:

- las opciones del filtro (`id`, nombre y etiqueta "Generación X");
- las especies de cada generación (`pokemon_species`).

El catálogo se aplana y ordena por id de Pokédex. Se trabaja con **especies** y
no con formas especiales: por ejemplo se muestra `urshifu`, no
`urshifu-single-strike`. El detalle de cada Pokémon se pide por id a
`/pokemon/{id}`.

### Filtrado y paginación en el servidor

PokéAPI no permite buscar por nombre ni filtrar por generación en un único
endpoint. Por eso el catálogo se construye en el servidor, se filtra y se pagina
allí, y solo se piden los detalles de los 10 Pokémon visibles. El cliente nunca
recibe el catálogo completo.

Los filtros viven en la URL (`?name=&generation=&page=`), así que son
compartibles y sobreviven a una recarga. Cada cambio de filtro vuelve a la
página 1. Las páginas fuera de rango (`?page=999`) se ajustan a la última
página válida y los parámetros inválidos caen en valores por defecto seguros.

### Habilidades: slots 1 y 2

La consigna pide las habilidades 1 y 2. La API devuelve todas las habilidades
con un `slot` y un flag `is_hidden`:

- se muestran únicamente las habilidades de los **slots 1 y 2**;
- se **excluyen las habilidades ocultas** (`is_hidden: true`), que PokéAPI ubica
  normalmente en el slot 3;
- si un Pokémon no tiene habilidad en el slot 2, la columna muestra `—`.

Se filtra por `slot` y por `is_hidden` a propósito, sin asumir que la habilidad
oculta siempre está en el slot 3. Ejemplos verificados:

- Rattata: Run Away (1) y Guts (2); Hustle (oculta, slot 3) no se muestra.
- Sentret: Run Away (1) y Keen Eye (2); Frisk (oculta) no se muestra.
- Bulbasaur: Overgrow (1); Chlorophyll es oculta, así que el slot 2 queda vacío.

Los nombres se muestran tal como los devuelve PokéAPI (en inglés), porque el
endpoint `/pokemon/{id}` no incluye traducciones.

### Caché

Los `fetch` a PokéAPI usan `next: { revalidate: 86400 }`. Los datos de Pokémon
cambian muy poco, así que se evita golpear la API en cada request. Las
generaciones y los detalles quedan en el Data Cache de Next.js durante 24 horas.

### Next.js 16

- `searchParams` es una `Promise` y se resuelve con `await` en el Server
  Component de la página.
- Se desactivó `cacheComponents` (el template nuevo lo trae activado) para
  mantener el modelo de caché clásico con `next.revalidate`, alineado con el
  repositorio de referencia.
- La tabla y la paginación son Server Components; solo los filtros y el estado
  de error son Client Components.

## Estructura

```text
src/
├── app/
│   ├── error.tsx            # Error boundary con reintento
│   ├── globals.css          # Tailwind, tokens y tipografía
│   ├── icon.svg             # Favicon con forma de Pokébola
│   ├── layout.tsx           # Layout raíz, NuqsAdapter y metadatos
│   ├── loading.tsx          # Estado de carga con skeletons
│   └── page.tsx             # Listado: lee searchParams y arma la página
├── components/
│   ├── pokemon/
│   │   ├── generation-badge.tsx   # Etiqueta de color por generación
│   │   ├── pokeball-icon.tsx      # Pokébola SVG
│   │   ├── pokemon-filters.tsx
│   │   ├── pokemon-pagination.tsx
│   │   ├── pokemon-sprite.tsx     # Imagen pequeña con respaldo
│   │   └── pokemon-table.tsx      # Tabla en desktop, tarjetas en mobile
│   └── ui/                  # Componentes de shadcn/ui
├── lib/
│   ├── format-pokemon.ts    # Nombres, habilidades y números romanos
│   ├── parse-search-params.ts
│   └── utils.ts
├── modules/
│   └── pokemon/
│       ├── constants.ts
│       ├── service/
│       │   └── pokemon.service.ts   # Cliente de PokéAPI y armado de la página
│       ├── types.ts
│       └── utils/
│           ├── abilities.ts
│           ├── build-list-href.ts
│           ├── filter-catalog.ts
│           ├── pagination.ts        # Páginas y números del paginado
│           └── sprites.ts           # Selección de imagen del Pokémon
└── types/
    └── pagination.ts        # Resultado paginado genérico
```

La organización sigue el patrón `src/modules/<dominio>` con utilidades puras
separadas de la capa de datos, para poder testearlas sin red.

## Pruebas

```bash
npm test
```

Las pruebas cubren (8 archivos, 51 casos):

- **Filtros** (`filter-catalog.test.ts`): búsqueda parcial, mayúsculas, tildes,
  filtro por generación, combinación de ambos y sin resultados.
- **Habilidades** (`abilities.test.ts`): slots 1 y 2, slot 2 ausente, habilidades
  ocultas descartadas incluso en el slot 2, slots inesperados y orden de llegada.
- **Paginación** (`pagination.test.ts`): cantidad de páginas, página fuera de
  rango, valores no finitos, última página incompleta y armado de los números
  del paginado (extremos, vecinas y puntos suspensivos).
- **URL y parámetros** (`build-list-href.test.ts`, `parse-search-params.test.ts`):
  construcción de enlaces conservando filtros y validación de la entrada.
- **Formato y servicio** (`format-pokemon.test.ts`,
  `pokemon.service.test.ts`): nombres legibles, números romanos, número de
  Pokédex y extracción del id desde las URLs de PokéAPI.
- **Imágenes** (`sprites.test.ts`): prioridad del artwork oficial, respaldo al
  sprite clásico y caso sin imagen.

## Notas

- Con 1.025 especies y páginas de 10, la última página tiene 5 Pokémon.
- El conteo corresponde a especies, no a formas alternativas.
- En la primera carga la app consulta varias veces PokéAPI (generaciones y los
  10 detalles visibles). Las siguientes cargas usan la caché del servidor.

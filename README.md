# Pokédex — Prueba técnica

Aplicación web que lista Pokémon obtenidos de [PokéAPI](https://pokeapi.co/),
con paginación de 10 elementos y filtros combinables por nombre y generación.

El proyecto está desarrollado siguiendo las convenciones y la arquitectura
modular del repositorio de referencia
[RhinoERP/rhino-app](https://github.com/RhinoERP/rhino-app).

## Stack

- [Next.js 16](https://nextjs.org/) con App Router y Server Components.
- React 19.
- TypeScript en modo estricto.
- Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com/) (Radix).
- Phosphor Icons.
- [nuqs](https://nuqs.dev/) para el estado de los filtros en la URL.
- [Biome](https://biomejs.dev/) para lint y formato.
- [Vitest](https://vitest.dev/) para las pruebas unitarias.
- npm como gestor de paquetes.

## Requisitos

- Node.js >= 22, preferentemente una versión LTS compatible.
- npm.
- Conexión a Internet para instalar dependencias y consultar PokéAPI.

No se necesitan credenciales, claves de API ni variables de entorno.

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/MartinoAntunez/test-tecnico.git
cd test-tecnico
```

Instalar las dependencias:

```bash
npm ci
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación queda disponible en:

http://localhost:3000

### Ejecución en producción

```bash
npm run build
npm run start
```

### Scripts

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | Verifica lint y formato con Biome |
| `npm run lint:fix` | Aplica correcciones y formato |
| `npm test` | Ejecuta las pruebas unitarias |
| `npm run test:watch` | Ejecuta las pruebas en modo watch |
| `npx tsc --noEmit` | Verifica los tipos de TypeScript |
| `npm audit` | Audita las dependencias |

## Funcionalidades

- Listado de Pokémon obtenido directamente de PokéAPI.
- Imagen, número de Pokédex, nombre, generación y habilidades.
- Paginación fija de un máximo de 10 Pokémon por página.
- Navegación mediante botones y números de página.
- Filtro por nombre con coincidencias parciales.
- Búsqueda sin distinguir mayúsculas, minúsculas ni tildes.
- Normalización de nombres compuestos, guiones y espacios múltiples.
- Filtro por generación, con opciones obtenidas dinámicamente de la API.
- Filtros combinables por nombre y generación.
- Botón para limpiar los filtros.
- Persistencia de filtros y paginación mediante la URL.
- Validación de parámetros de búsqueda.
- Estados de carga, error y ausencia de resultados.
- Diseño adaptable a computadoras, tablets y celulares.
- Interfaz en español.

## Interfaz

La estética busca una Pokédex moderna y minimalista, priorizando la
legibilidad y la experiencia de usuario.

### Identidad visual

- Tipografía Inter, cargada mediante `next/font`.
- Rojo de marca `#DC3545`.
- Fondo general `#F5F6F8`.
- Contenedores blancos `#FFFFFF`.
- Bordes `#E2E8F0`.
- Texto principal `#171B26`.
- Encabezado con Pokébola SVG, utilizada también como favicon.
- Subtítulo "Explorá el universo Pokémon".

### Experiencia de usuario

- Etiquetas de colores para diferenciar las generaciones.
- Habilidades representadas mediante etiquetas visuales.
- Estados de hover discretos.
- Buscador y selector de generación.
- Indicadores de carga mediante skeletons.
- Mensajes informativos cuando no existen resultados.
- Paginación con números cercanos a la página actual y puntos suspensivos.
- Tabla en escritorio y tarjetas apiladas en dispositivos móviles.

Las imágenes provienen de los artworks oficiales que devuelve PokéAPI
(`sprites.other["official-artwork"]`), con el sprite clásico como respaldo.

Se muestran mediante `next/image` en modo `unoptimized`. El dominio
`raw.githubusercontent.com` está declarado en `next.config.ts`.

## Decisiones técnicas

### Next.js, Vite y Vitest

El repositorio de referencia utiliza Next.js como framework principal,
Turbopack para desarrollo y compilación, y Vitest para las pruebas unitarias.

Siguiendo esa arquitectura, se utilizó Next.js con App Router, TypeScript
y Vitest, sin incorporar Vite como compilador independiente de la aplicación.

Vitest está construido sobre el ecosistema de Vite y permite realizar pruebas
unitarias manteniendo la coherencia con las herramientas utilizadas en
RhinoERP.

Esta decisión interpreta la mención de Vite en la consigna a partir del stack
del repositorio de referencia.

### Datos reales y generaciones dinámicas

No existe una lista fija de generaciones ni de Pokémon escrita en el código.

La aplicación consulta los siguientes endpoints de PokéAPI:

| Endpoint | Propósito |
| --- | --- |
| `/generation?limit=100` | Obtener las generaciones disponibles |
| `/generation/{id}` | Obtener las especies de cada generación |
| `/pokemon/{id}` | Obtener las habilidades e imágenes |

A partir de las generaciones se construye un catálogo que contiene:

- Identificador de Pokédex.
- Nombre de la especie.
- Identificador de generación.
- Nombre de generación.

El catálogo se aplana y ordena por número de Pokédex.

Se trabaja con especies y sus formas predeterminadas, sin incluir las formas
alternativas como entradas independientes. Por ejemplo, se muestra `urshifu`
en lugar de `urshifu-single-strike`.

### Filtrado y paginación en el servidor

PokéAPI no ofrece un endpoint que permita combinar búsquedas parciales por
nombre, generación y paginación en una única consulta.

Por este motivo, el catálogo se construye en el servidor siguiendo este flujo:

1. Obtener las generaciones y sus especies.
2. Construir el catálogo completo.
3. Aplicar los filtros de nombre y generación.
4. Calcular la cantidad de resultados y páginas.
5. Seleccionar un máximo de 10 Pokémon.
6. Consultar los detalles de los Pokémon visibles.
7. Renderizar el listado.

Los filtros se aplican antes de paginar, por lo que la búsqueda se realiza
sobre todo el catálogo y no solamente sobre los Pokémon de la página actual.

Esta estrategia evita descargar el catálogo completo en el navegador y
solicitar los detalles de todos los Pokémon simultáneamente.

### Normalización de búsquedas

Para mejorar la experiencia de búsqueda, los nombres del catálogo y el texto
ingresado por el usuario se normalizan antes de compararse.

La normalización:

- Convierte el texto a minúsculas.
- Elimina las tildes.
- Reemplaza los guiones por espacios.
- Reduce los espacios múltiples a uno solo.
- Elimina los espacios al comienzo y al final.

Por ejemplo, las siguientes búsquedas permiten encontrar a Mr Mime:

- `MR MIME`
- `mr-mime`
- `Mr Mime`
- `Mr   Mime`

También se admiten coincidencias parciales, como `pika` para Pikachu.

### Estado de los filtros y validación de URL

Los filtros se almacenan en la URL mediante `nuqs`, lo que permite compartir
una búsqueda y conservarla después de recargar la página.

Ejemplo:

```text
/?name=pika&generation=1&page=1
```

Cada cambio de filtro vuelve a la primera página y la navegación entre
páginas conserva los filtros activos.

Los parámetros numéricos deben ser números enteros positivos seguros.
Los valores con caracteres adicionales, decimales o formatos incorrectos
se descartan.

| Parámetro | Comportamiento |
| --- | --- |
| `page=0` | Primera página |
| `page=-1` | Primera página |
| `page=abc` | Primera página |
| `page=2abc` | Primera página |
| `page=2.5` | Primera página |
| `page=999` | Última página disponible, si supera el total |
| `generation=abc` | Elimina el filtro inválido |
| `generation=999` | Elimina la generación si no existe en la API |

Las generaciones se validan utilizando los datos obtenidos desde PokéAPI,
sin establecer un número máximo fijo.

Cuando una generación es inválida, se redirecciona a una URL válida,
conservando la búsqueda por nombre y regresando a la primera página.

El nombre de búsqueda tiene un límite de 50 caracteres en el servidor.

### Habilidades: slots 1 y 2

La consigna solicita mostrar las habilidades 1 y 2 de cada Pokémon.

PokéAPI devuelve las habilidades con un número de `slot` y una propiedad
`is_hidden`.

Se decidió:

- Mostrar las habilidades normales de los slots 1 y 2.
- Excluir las habilidades ocultas (`is_hidden: true`).
- Mostrar un guion cuando una habilidad no está disponible.

La selección comprueba tanto el slot como la propiedad `is_hidden`, sin
asumir que una habilidad oculta siempre se encuentra en el slot 3.

Ejemplos:

| Pokémon | Habilidad 1 | Habilidad 2 |
| --- | --- | --- |
| Bulbasaur | Overgrow | — |
| Rattata | Run Away | Guts |
| Sentret | Run Away | Keen Eye |

Los nombres de las habilidades se presentan en inglés, según los
identificadores devueltos por PokéAPI y adaptados para su lectura.

### Caché y rendimiento

Las consultas a PokéAPI utilizan:

```typescript
next: { revalidate: 86400 }
```

Esto configura un intervalo de revalidación de 24 horas mediante el Data
Cache de Next.js.

Como los datos de Pokémon cambian con poca frecuencia, esta estrategia
reduce las solicitudes repetidas a la API.

Los detalles se consultan únicamente para los Pokémon de la página
seleccionada, con un máximo de 10 por página.

### Arquitectura de Next.js

- Se utiliza App Router.
- Los `searchParams` se resuelven mediante `await` en el Server Component
  de la página.
- Se utiliza el modelo de caché clásico con `next.revalidate`.
- La tabla y la paginación se renderizan como Server Components.
- Los filtros y el estado de error utilizan Client Components.

Se mantiene una separación entre la interfaz, la lógica del dominio y
los servicios de datos.

## Estructura del proyecto

```text
src/
├── app/
│   ├── error.tsx
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── loading.tsx
│   └── page.tsx
├── components/
│   ├── pokemon/
│   │   ├── generation-badge.tsx
│   │   ├── pokeball-icon.tsx
│   │   ├── pokemon-filters.tsx
│   │   ├── pokemon-pagination.tsx
│   │   ├── pokemon-sprite.tsx
│   │   └── pokemon-table.tsx
│   └── ui/
├── lib/
│   ├── format-pokemon.ts
│   ├── parse-search-params.ts
│   └── utils.ts
├── modules/
│   └── pokemon/
│       ├── constants.ts
│       ├── service/
│       │   └── pokemon.service.ts
│       ├── types.ts
│       └── utils/
│           ├── abilities.ts
│           ├── build-list-href.ts
│           ├── filter-catalog.ts
│           ├── pagination.ts
│           └── sprites.ts
└── types/
    └── pagination.ts
```

La organización sigue el patrón `src/modules/<dominio>` del repositorio
de referencia.

- `app/`: rutas, composición de páginas y estados de la aplicación.
- `components/`: componentes visuales reutilizables.
- `modules/pokemon/`: lógica específica del dominio Pokémon.
- `service/`: comunicación con PokéAPI y preparación de los datos.
- `lib/`: funciones auxiliares generales.
- `types/`: tipos compartidos.

Las funciones puras están separadas de la capa de datos, lo que permite
realizar pruebas unitarias sin depender de solicitudes a Internet.

## Pruebas unitarias

Para ejecutar las pruebas:

```bash
npm test
```

El proyecto cuenta con 56 pruebas unitarias distribuidas en 8 archivos.

| Archivo | Pruebas |
| --- | ---: |
| `pagination.test.ts` | 17 |
| `filter-catalog.test.ts` | 10 |
| `parse-search-params.test.ts` | 7 |
| `abilities.test.ts` | 6 |
| `format-pokemon.test.ts` | 6 |
| `build-list-href.test.ts` | 5 |
| `sprites.test.ts` | 3 |
| `pokemon.service.test.ts` | 2 |
| **Total** | **56** |

Las pruebas cubren:

- Búsqueda parcial por nombre.
- Normalización de mayúsculas, tildes, guiones y espacios.
- Búsqueda de nombres compuestos.
- Filtros por generación y filtros combinados.
- Selección de habilidades normales.
- Exclusión de habilidades ocultas.
- Habilidades inexistentes.
- Cálculo de páginas y límites de paginación.
- Última página incompleta.
- Construcción de enlaces conservando los filtros.
- Validación de parámetros numéricos.
- Formato de nombres y generaciones.
- Extracción de identificadores desde las URLs.
- Selección y respaldo de imágenes.

Se incorporaron pruebas de regresión para verificar las correcciones
relacionadas con los nombres compuestos y los parámetros de URL inválidos.

## Verificaciones de calidad

Durante la revisión final se ejecutaron las siguientes comprobaciones:

| Verificación | Resultado |
| --- | --- |
| `npm run lint` | 37 archivos sin errores |
| `npm test` | 56 de 56 pruebas aprobadas |
| `npx tsc --noEmit` | Sin errores de TypeScript |
| `npm run build` | Compilación exitosa |
| `npm audit` | 0 vulnerabilidades detectadas |

La auditoría de dependencias corresponde al estado de los paquetes
en el momento de la verificación.

## Cumplimiento de la consigna

| Requisito | Implementación |
| --- | --- |
| Repositorio test-tecnico | GitHub |
| Arquitectura de referencia | Next.js y estructura modular |
| Consumo de API | PokéAPI |
| Máximo de 10 Pokémon por página | Paginación en el servidor |
| Nombre del Pokémon | Implementado |
| Generación | Implementado |
| Habilidad 1 | Implementado |
| Habilidad 2 | Implementado |
| Buscador por nombre | Implementado |
| Filtro por generación | Implementado |
| Entrega del código | Repositorio GitHub |

## Notas

- El catálogo se genera dinámicamente a partir de PokéAPI.
- Con 1.025 especies, el listado se distribuye en 103 páginas y la última
  contiene 5 Pokémon.
- El total puede variar si PokéAPI incorpora nuevas especies.
- El conteo corresponde a especies y no a formas alternativas.
- La primera carga requiere varias consultas a PokéAPI. Las siguientes
  pueden aprovechar la caché del servidor.
- La aplicación no necesita una base de datos propia ni autenticación.

## Fuente de datos

[PokéAPI](https://pokeapi.co/)
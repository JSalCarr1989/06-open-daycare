# SPEC 01 — Home con feed de publicaciones

> **Estado:** Approved
> **Depende de:** —
> **Fecha:** 2026-12-05
> **Objetivo:** Replicar visualmente el mockup `references/pantallas/feed.dc.html` como página principal `/` de la app, usando React, Tailwind v4 y datos estáticos.

## Scope

**In:**

- Reemplazar el contenido starter de `app/page.tsx` por el feed del mockup en `/`.
- Sidebar de escritorio de 248px con logo, botón "Nueva publicación", navegación y perfil de la maestra.
- Encabezado `GUARDERÍA · SALA SOLES`, saludo `Buenas, Caro` y subtítulo `12 niños · martes 17 jun`.
- Composer visual ("Compartí un momento…") y separador "PUBLICADO HOY".
- Tres tarjetas de publicación con los tipos `LOGRO`, `ACTIVIDAD` y `ANUNCIO`, incluyendo placeholder de foto, likes y comentarios.
- Tokens de color y tipografía del mockup (Fredoka + Nunito) aplicados globalmente.
- Adaptación responsive básica: sidebar visible en desktop, oculto en pantallas angostas.
- Copys en español idénticos al mockup, incluido el voseo ("Compartí", "publicado por vos").

**Out of scope (for future specs):**

- Autenticación, sesiones y permisos.
- Base de datos, API routes y persistencia.
- Crear, editar, likear o comentar publicaciones.
- Páginas `/ninos`, `/avisos`, `/mi-cuenta`, `/crear-publicacion` y detalle de publicación.
- Navegación real entre pantallas.
- Modo oscuro, i18n y tests automatizados.

## Data model

Este feature introduce datos estáticos de presentación, sin persistencia. Viven en `lib/feed-data.ts`.

```ts
export type PostKind = "achievement" | "activity" | "announcement";

export type Post = {
  id: string;
  kind: PostKind;
  author: string;
  time: string;          // "14:20"
  audience: string;      // "familia de Mateo" | "toda la sala"
  body: string;
  likes: number;
  comments: number;
  photoLabel?: string;   // solo en ACTIVIDAD
  avatar:
    | { type: "initial"; initial: string; bg: string; color: string }
    | { type: "icon"; icon: "announce"; bg: string; color: string };
};

export const postKindStyles: Record<
  PostKind,
  { label: string; bg: string; dot: string; text: string }
> = {
  achievement:  { label: "LOGRO",     bg: "#CFEBD8", dot: "#3E9B6C", text: "#3E9B6C" },
  activity:     { label: "ACTIVIDAD", bg: "#C7E7F1", dot: "#2E89A6", text: "#2E89A6" },
  announcement: { label: "ANUNCIO",   bg: "#CCD8F4", dot: "#4E72C8", text: "#4E72C8" },
};

export const teacher = {
  name: "Caro Giménez",
  role: "Maestra · Soles",
  initial: "C",
  room: "Sala Soles",
};

export const navItems = [
  { label: "Feed", href: "#", icon: "home", active: true },
  { label: "Niños", href: "#", icon: "kids", active: false },
  { label: "Avisos", href: "#", icon: "bell", active: false },
  { label: "Mi cuenta", href: "#", icon: "user", active: false },
] as const;
```

Mapeo entre el tipo interno y el texto visible:

| `PostKind` (código) | Texto en pantalla |
|---|---|
| `achievement` | `LOGRO` |
| `activity` | `ACTIVIDAD` |
| `announcement` | `ANUNCIO` |

El valor del tipo nunca se renderiza directamente. El componente lee `postKindStyles[kind].label` y pinta ese texto en español.

Contenido de las 3 publicaciones, copiado literal del mockup:

| id | kind | author | time | audience | likes | comments |
|---|---|---|---|---|---|---|
| `mateo-achievement` | `achievement` | Mateo | 14:20 | familia de Mateo | 3 | 1 |
| `mateo-painting` | `activity` | Mateo | 09:40 | familia de Mateo | 5 | 2 |
| `park-announcement` | `announcement` | Anuncio general | 07:50 | toda la sala | 8 | 0 |

Convenciones de presentación:

- Las fechas y horas son strings fijos; no se calculan.
- Los enlaces internos usan `href="#"` y no navegan.
- Los likes y comentarios son `<span>` de solo lectura.
- Los iconos son SVG inline, sin librería externa.
- Los identificadores de código (tipos, valores, variables, props, funciones y componentes) van en inglés.
- Los copys visibles para el usuario quedan en español, tal como en el mockup.
- El HTML renderizado muestra la etiqueta en español; los valores `achievement`, `activity` y `announcement` solo existen en el código.
- `alt`, `aria-label` y `title` que lee el usuario van en español.

## Implementation plan

1. **Base visual y fuentes.** Actualizar `app/layout.tsx` para cargar `Fredoka` y `Nunito` con `next/font/google`, exponer `--font-fredoka` y `--font-nunito`, poner `lang="es"`, metadata `OpenDayCare` y el fondo `#F6ECDF`. Actualizar `app/globals.css` con los tokens de color en `@theme`, la tipografía base y el estilo de scrollbar. Verificación: `npm run dev` muestra fondo cálido y tipografías correctas.
2. **Datos estáticos.** Crear `lib/feed-data.ts` con tipos, estilos por tipo de publicación, maestra, navegación, textos del encabezado y las 3 publicaciones. Verificación: `npx tsc --noEmit` sin errores.
3. **Iconos.** Crear `components/icons.tsx` con los SVG del mockup: logo sol, plus, home, niños, campana, usuario, logout, cámara, corazón, comentario, imagen y anuncio. Verificación: cada icono acepta `className`/tamaño y compila.
4. **Sidebar.** Crear `components/app-sidebar.tsx` con logo "OpenDayCare / Sala Soles", botón "Nueva publicación", navegación con Feed activo y footer de perfil con botón de salir. Verificación: se ve igual al mockup a 1440px y desaparece por debajo de `lg`.
5. **Composer y tarjetas.** Crear `components/composer.tsx` y `components/post-card.tsx`. La tarjeta resuelve badge, avatar, audiencia, cuerpo, placeholder de foto y barra de acciones según `PostKind`, usando `postKindStyles[kind].label` para el texto español. Verificación: los 3 tipos renderizan con sus colores y etiquetas exactas.
6. **Página principal.** Reemplazar `app/page.tsx` por un Server Component que compone sidebar + main, encabezado, composer, separador "PUBLICADO HOY" y mapa de publicaciones. Verificación: `/` muestra el feed completo sin errores en consola.
7. **Ajuste responsive y verificación final.** Ocultar sidebar bajo `lg`, reducir padding del contenido y confirmar ausencia de scroll horizontal en 360px. Ejecutar `npm run lint`, `npx tsc --noEmit`, `npm run build` y comparar screenshot en `.playwright-mcp/` contra `references/screenshots/`.

## Acceptance criteria

- [x] `/` renderiza el feed sin errores en consola.
- [x] A 1440px de ancho el sidebar mide 248px y es sticky a altura completa.
- [x] Por debajo de 1024px el sidebar no se muestra y el contenido ocupa el ancho disponible sin scroll horizontal.
- [x] El encabezado muestra exactamente `GUARDERÍA · SALA SOLES`, `Buenas, Caro` y `12 niños · martes 17 jun`.
- [x] Existen exactamente 3 publicaciones con badges `LOGRO`, `ACTIVIDAD` y `ANUNCIO`.
- [x] El HTML visible nunca muestra `achievement`, `activity` ni `announcement` como texto; solo las etiquetas en español.
- [x] Tipos, variables, props y funciones usan nombres en inglés; el español queda limitado a copys, `alt`/`aria-label` y datos de ejemplo.
- [x] Los contadores son 3/1, 5/2 y 8/0 en likes/comentarios respectivamente.
- [x] La publicación de actividad muestra el placeholder `Foto · pintando con témperas`.
- [x] El fondo de la app es `#F6ECDF`, las tarjetas `#FFFDF9` y los bordes `#ECE0D0`.
- [x] Títulos y nombres usan Fredoka; el resto del texto usa Nunito.
- [x] Los enlaces del sidebar y del composer tienen `href="#"` y no navegan.
- [x] No hay componentes con `"use client"` ni estado de React.
- [x] No se hacen requests a `fonts.googleapis.com` en runtime.
- [x] `npm run lint`, `npx tsc --noEmit` y `npm run build` terminan sin errores.

## Decisions

- **Sí:** Server Component estático, sin estado. El pedido es fidelidad visual; agregar interacción sería código descartable.
- **Sí:** `next/font/google` para Fredoka y Nunito. Autohospeda las fuentes, evita parpadeo y mantiene el render idéntico.
- **No:** `<link>` de Google Fonts del mockup. Depende de red en runtime y no es la convención de Next.
- **Sí:** tokens en `@theme` de Tailwind v4. Evita repetir hex por todo el JSX y centraliza la paleta.
- **Sí:** componentes separados (`app-sidebar`, `composer`, `post-card`, `icons`) y datos en `lib/feed-data.ts`. Facilita conectar datos reales después.
- **No:** una sola página monolítica. Sería más corta de escribir pero difícil de extender.
- **Sí:** copiar los copys en español literalmente, incluido el voseo. El mockup es la fuente de verdad.
- **Sí:** identificadores de código en inglés (`PostKind`, `achievement`, `activity`, `announcement`, `postKindStyles`). Es la regla del proyecto; los textos visibles para el usuario siguen en español.
- **Sí:** separar tipo interno de etiqueta visible con `postKindStyles[kind].label`. El componente no hardcodea "LOGRO" por cada tipo ni renderiza el valor del union.
- **Sí:** `href="#"` para navegación inexistente. Evita 404 y no inventa rutas.
- **No:** rutas placeholder. No aportan al objetivo visual.
- **Sí:** sidebar oculto en móvil. Es la adaptación mínima que evita romper el layout.
- **No:** barra inferior móvil o sidebar colapsado a iconos. Agrega diseño que el mockup no tiene.
- **Sí:** SVG inline reutilizables. Evita una dependencia de iconos para 12 iconos.
- **No:** `next/image` para la foto. El mockup usa un placeholder con borde punteado, no una imagen real.
- **Sí:** eliminar Geist y el modo oscuro del starter. No pertenecen a este diseño.
- **No:** `"use cache"`, `Suspense` o datos async. La página es completamente estática; no hay nada que cachear.

## Risks

| Risk | Mitigation |
|---|---|
| Las fuentes cargan con pesos distintos y cambian el ancho del texto | Declarar exactamente los pesos usados: Fredoka 400–700 y Nunito 400–800. |
| El sidebar sticky + scroll independiente del main no se replica bien | Usar `h-screen`, `overflow-y-auto` en el main y `sticky top-0` en el sidebar, igual que el mockup. |
| El layout se rompe en móvil al ocultar el sidebar | Reducir padding del contenido y verificar a 360px con Playwright. |
| Diferencias de 1–2px por sombras y bordes | Comparar screenshot contra el mockup y ajustar radios, sombras y spacing en la tarjeta. |

## What is **not** in this spec

- Login, registro y autenticación.
- Base de datos y persistencia.
- Publicar, editar, likear o comentar de verdad.
- Las demás pantallas de `references/pantallas/`.
- Navegación entre rutas.
- Modo oscuro y multi-idioma.

Cada uno de esos, si llega, va en su propia spec.

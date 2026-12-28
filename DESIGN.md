# DESIGN.md: sistema visual de ASE-CA LAB

Fuente de verdad de la UI.

> **Estado:** este documento define el **objetivo**. Las fases 1 a 4 de la [sección 9.4](#94-orden-de-trabajo) están aplicadas: tokens, componentes base y todas las secciones. El catálogo de Services usa pestañas con texto real desde la 2.1.0. También está aplicada la fase 6 (SEO e imagen para compartir). Falta la revisión final (fase 5). El detalle está en la [sección 8](#8-auditoría-y-deuda-actual) y cómo migrarlo, en la [sección 9](#9-mapeo-de-migración). Si el código y este archivo difieren, manda este archivo.

## 1. Resumen

| | |
|---|---|
| **Qué es** | Landing pública de una página para un laboratorio de pruebas mecánicas, metalografía y microscopía óptica, que también da asesoría y capacitación |
| **Quién la usa** | Clientes industriales que buscan ensayos o cursos (deducido de los textos del sitio) |
| **Objetivo principal** | Que la persona envíe el formulario de contacto |
| **Dónde** | Web pública en móvil, tablet y escritorio. No es kiosko ni app interna |
| **Idioma** | Español de México, trato de "tú" |
| **Modo** | Solo claro. No hay modo oscuro |
| **Stack** | Next 16, React 19, Tailwind 4, framer-motion, lucide-react |
| **Orden de la página** | Navbar, Hero, Values, Services, Announcements, About, Certifications, Contact, Footer |
| **Dirección visual** | Premium y sobria: fotografía grande, mucho blanco, superficies planas y píldoras. La estructura se inspira en las páginas de producto de Meta; colores, logo, fuente y contenido son de ASE-CA LAB |

### 1.1 Contenido que no se toca

El rediseño cambia **cómo se ve** el sitio, no lo que dice ni lo que muestra.

- No se elimina, sustituye ni resume ninguna imagen, video, texto, enlace, norma, dato de contacto o sección.
- No se agrega contenido inventado: ni cifras, ni testimonios, ni certificaciones, ni frases nuevas.
- El orden de las secciones se conserva.
- Reacomodar sí se permite: un párrafo puede pasar a lista con las mismas palabras, y un texto puede salir de encima de una imagen para ir debajo.
- Las imágenes con texto dentro (anuncio, About) se muestran completas, sin recorte.
- Excepción autorizada (2.1.0): los seis slides del catálogo pasaron de imagen a texto real. Sus títulos y descripciones se conservan, y las listas dicen lo mismo que los slides, con la ortografía corregida. Los `slide-1.png` a `slide-6.png` no se borran: solo dejaron de cargarse.
- Los archivos sin uso de `public/assets/` (B2) tampoco se borran sin autorización.

**Cómo se comprueba:** antes y después de cada fase se compara la lista de textos visibles, `src` de imágenes y videos, y `href`. Solo pueden aparecer textos de accesibilidad nuevos (`alt`, `aria-label`, labels, avisos para lector de pantalla), los textos del catálogo que antes estaban dentro de los slides y los mensajes de estado del formulario.

## 2. Principios de diseño

1. **La foto es el diseño.** Las imágenes van grandes, en marcos de 32 px de radio, sin borde ni sombra. Alrededor, blanco.
2. **El rojo es escaso.** El botón `accent` aparece solo en dos lugares: el hero y el envío del formulario. Los demás botones son azules o blancos. Así, donde hay un botón rojo, está el contacto.
3. **Plano por defecto.** La jerarquía sale del tamaño, el espacio y una línea de 1 px. En la página solo se eleva el formulario.
4. **Títulos grandes, trazo medio.** Peso 500 a gran tamaño y entradas en 300. La negrita 700 no se usa.
5. **Precisión de laboratorio.** Un valor por decisión: una forma de botón, un peso de título, un tratamiento por tipo de card.
6. **Se lee antes de decorarse.** El texto va sobre fondo sólido o sobre overlay suficiente. Nunca sobre una imagen que ya trae texto.
7. **Funciona con el pulgar.** Toda área táctil mide al menos 44×44 px.
8. **El movimiento acompaña.** Nada esencial depende de una animación, y todo se puede pausar o reducir.

## 3. Tokens

### 3.1 Paleta

La paleta es la misma de la versión 1.0.0: el rediseño no agrega colores de interfaz. Los fondos del catálogo (3.2) son exclusivos de esa sección. Los valores marcados con ● ya existían en el código. Los demás completan la escala.

| Paso | `primary` (azul) | `accent` (rojo) | `highlight` (naranja) | `gray` (Tailwind 4) |
|---|---|---|---|---|
| 50 | `#eaf0f8` | `#fdf3f2` | `#fff4ec` | `#f9fafb` ● |
| 100 | `#d9e2ef` | `#fbe3e1` | `#ffe4d1` | `#f3f4f6` ● |
| 200 | `#b3c6df` | `#f5c4c0` | `#ffc9a3` | `#e5e7eb` ● |
| 300 | `#83a1c9` | `#eb9790` | `#ff9a52` | `#d1d5dc` ● |
| 400 | `#4f78ae` | `#db6158` | `#ff7f2a` | `#99a1af` |
| 500 | `#2f5f9c` | `#c93b2f` | `#ff6500` ● | `#6a7282` |
| 600 | `#1c4a86` | `#b92d21` | `#d95400` | `#4a5565` ● |
| 700 | `#173f73` | `#a82419` ● | `#ad4300` | `#364153` |
| 800 | `#133565` | `#8b1c13` | `#823200` | `#1e2939` |
| 900 | `#102c57` ● | `#6f160f` | `#572200` | `#101828` |
| 950 | `#0b1f3f` | `#430c08` | `#331400` | `#030712` |

### 3.2 Tokens semánticos

Los componentes usan **solo** esta tabla, nunca la paleta directamente.

| Token | Valor | Origen | Uso |
|---|---|---|---|
| `bg` | `#ffffff` | blanco | Fondo de página, secciones y navbar |
| `bg-subtle` | `#f9fafb` | gray-50 | Sección alterna |
| `surface` | `#ffffff` | blanco | Cards e inputs |
| `surface-inverse` | `#102c57` | primary-900 | Certifications, Footer, panel del anuncio |
| `surface-inverse-raised` | `#284168` | blanco al 10 % sobre primary | Cards sobre azul |
| `border` | `#e5e7eb` | gray-200 | Borde de cards, divisores, línea del navbar |
| `border-strong` | `#6a7282` | gray-500 | Borde de inputs |
| `border-inverse` | `#284168` | blanco al 10 % sobre primary | Divisores sobre azul |
| `text` | `#101828` | gray-900 | Texto escrito en inputs, texto fuerte |
| `text-muted` | `#4a5565` | gray-600 | Párrafos |
| `text-placeholder` | `#6a7282` | gray-500 | Placeholder y ayuda |
| `text-inverse` | `#ffffff` | blanco | Títulos sobre azul o rojo |
| `text-inverse-muted` | `#d9e2ef` | primary-100 | Párrafos y enlaces sobre azul |
| `primary` | `#102c57` | primary-900 | Títulos, iconos, enlaces del navbar, botón secundario |
| `primary-hover` | `#0b1f3f` | primary-950 | Hover del botón secundario |
| `primary-subtle` | `#eaf0f8` | primary-50 | Hover de botones claros, de enlaces del navbar y del menú |
| `accent` | `#a82419` | accent-700 | Botón primario, antetítulos, indicador activo |
| `accent-hover` | `#8b1c13` | accent-800 | Hover |
| `accent-active` | `#6f160f` | accent-900 | Active |
| `highlight` | `#ff9a52` | highlight-300 | Texto e iconos naranjas sobre azul |
| `focus-ring` | `#102c57` | primary-900 | Focus sobre fondo claro |
| `focus-ring-inverse` | `#ffffff` | blanco | Focus sobre azul o foto |
| `success` / `success-bg` | `#016630` / `#dcfce7` | green-800 / 100 | Mensaje de éxito |
| `warning` / `warning-bg` | `#973c00` / `#fef3c6` | amber-800 / 100 | Avisos (sin uso hoy) |
| `danger` / `danger-bg` | `#9f0712` / `#ffe2e2` | red-800 / 100 | Errores |
| `info` / `info-bg` | `#1c4a86` / `#eaf0f8` | primary-600 / 50 | Información (sin uso hoy) |

**Colores del catálogo**

Fondos de los paneles de Services. Salen de los slides originales, oscurecidos donde hacía falta para el texto blanco. Son **exclusivos de esa sección**: no se usan en botones, textos, bordes ni en otra sección. Materiales usa `surface-inverse`.

| Token | Valor | Panel |
|---|---|---|
| `catalog-polymer` | `#4b4a57` | Polímeros |
| `catalog-metal` | `#232323` | Metálicas |
| `catalog-wood` | `#7a412c` | Madera |
| `catalog-misc` | `#4d504e` | Misceláneos |
| `catalog-paper` | `#6e5128` | Cartón y Papel |

Reglas de color:
- `highlight` se usa **solo sobre azul**. En los paneles del catálogo es solo decorativo (viñetas y arco), nunca texto. No es color de texto sobre blanco: `#ff6500` da 2.95.
- `accent` tiene tres usos: botón primario, antetítulo e indicador activo (navbar), más el hover del icono de Facebook. No se usa en iconos ni en fondos de sección.
- `accent` **nunca** es texto sobre `primary`: da 1.92.
- `danger` y `accent` se parecen. Un error siempre lleva icono y texto.
- No uses opacidades para crear colores de texto (`text-white/80`). Usa un token.

**Overlays**

| Uso | Valor |
|---|---|
| Foto del hero, antes de `lg` | `#102c57` al 80 %, uniforme |
| Foto del hero desde `lg`, e imagen para compartir | Degradado de izquierda a derecha de `#102c57`: 90 % en 0, 80 % en 60 %, 35 % en 100 % |

- El texto del hero ocupa como máximo el 60 % izquierdo del marco. Fuera de esa zona el overlay baja y la foto se ve.
- Debajo de texto, el overlay nunca baja del 80 %.
- La imagen de Values es un fondo abstracto con el encabezado encima: lleva `primary` al 80 %, uniforme en todos los anchos.

### 3.3 Azul del logo

El logo usa `#216ab0`, distinto de `primary`. Se conserva como color **exclusivo del logotipo** y de piezas gráficas (anuncios).

- No es token de UI: no se usa en botones, enlaces, títulos ni fondos.
- Sobre blanco da 5.59 y va sin fondo. Es el caso del navbar.
- Sobre `primary` da 2.46 y se pierde. En el footer va sobre un círculo blanco sólido.
- No se recolorea, deforma ni recorta.

### 3.4 Contraste WCAG

Mínimos AA: 4.5 en texto normal; 3 en texto grande (24 px, o 18.66 px en negrita), iconos y bordes de controles. Ratios truncados a dos decimales.

| Texto o elemento | Fondo | Ratio |
|---|---|---|
| `text` | `surface` | 17.74 |
| `text-muted` | `surface` / `bg-subtle` | 7.55 / 7.23 |
| `text-placeholder`, `border-strong` | `surface` | 4.83 |
| `primary` | `surface` / `bg-subtle` | 13.81 / 13.22 |
| `accent` | `surface` / `bg-subtle` | 7.16 / 6.85 |
| `text-inverse` | `accent` / `accent-hover` / `accent-active` | 7.16 / 9.23 / 11.68 |
| `text-inverse` | `primary` / `primary-hover` | 13.81 / 16.38 |
| `text-inverse-muted` | `surface-inverse` / `surface-inverse-raised` | 10.57 / 7.85 |
| `highlight` | `surface-inverse` / `surface-inverse-raised` | 6.57 / 4.88 |
| `primary` / `text-muted` | `primary-subtle` | 12.05 / 6.59 |
| `text-inverse` / `text-inverse-muted` | Overlay al 80 % sobre blanco puro (peor caso) | 7.42 / 5.68 |
| `danger` | `surface` | 8.35 |
| `success` | `success-bg` | 6.49 |
| `warning` | `warning-bg` | 6.36 |
| `danger` | `danger-bg` | 6.85 |
| `info` | `info-bg` | 7.71 |

Paneles del catálogo. `highlight` ahí es decorativo y no necesita mínimo:

| Fondo | `text-inverse` | `text-inverse-muted` | `highlight` (viñetas y arco) |
|---|---|---|---|
| `surface-inverse` | 13.81 | 10.57 | 6.57 |
| `catalog-polymer` | 8.69 | 6.65 | 4.13 |
| `catalog-metal` | 15.71 | 12.03 | 7.48 |
| `catalog-wood` | 8.01 | 6.13 | 3.81 |
| `catalog-misc` | 8.16 | 6.24 | 3.88 |
| `catalog-paper` | 7.31 | 5.59 | 3.48 |

### 3.5 Tipografía

Familia única: `Poppins, sans-serif`. Pesos permitidos: **300, 400, 500 y 600**. El 700 sale del sistema.

| Token | Tamaño | Interlineado | Tracking | Peso | Uso |
|---|---|---|---|---|---|
| `text-sm` | 14 px | 1.625 | 0 | 400 | Texto de cards de normas, ayuda, errores de campo, crédito. Antetítulos (600) |
| `text-base` | 16 px | 1.625 | 0 | 400 | Párrafos, inputs, enlaces (500), botones (500) |
| `text-lg` | 18 px | 1.5 | 0 | 500 | Título de card chica, botón grande |
| `text-xl` | 20 px | 1.4 | 0 | 300 o 500 | Párrafo de entrada en móvil (300), título de card y de columna (500). Subtítulo del hero en móvil (400) |
| `text-2xl` | 24 px | 1.33 | -0.01em | 300 o 500 | Párrafo de entrada desde `md` (300), título de card destacada y de panel del catálogo en móvil (500). Subtítulo del hero desde `md` (400) |
| `text-4xl` | 36 px | 1.15 | -0.02em | 500 | `h1` y `h2` en móvil; `h3` del catálogo desde `lg` |
| `text-5xl` | 48 px | 1.1 | -0.02em | 500 | `h2` desde `md`; `h1` en `md` |
| `text-display` | 64 px | 1.1 | -0.02em | 500 | `h1` desde `lg` |

- `h1`: `text-4xl md:text-5xl lg:text-display`. Hay uno por página.
- `h2`: `text-4xl md:text-5xl`, igual en todas las secciones.
- `h1` y `h2` llevan `text-balance`. Si una palabra no cabe a 320 px de ancho, usa `hyphens-auto` (requiere `lang="es-MX"` en `<html>`).
- El peso 300 es solo para párrafos de entrada de 20 px o más sobre fondo claro. Sobre foto o azul, 400.
- El texto de párrafo mide como máximo 768 px de ancho (`max-w-3xl`).
- Los párrafos de más de 3 líneas van alineados a la izquierda.
- El tracking va en el token; no se ajusta a mano. No se usan mayúsculas sostenidas.

### 3.6 Espaciado

Base 4 px, con los pasos de Tailwind. Solo se permiten estos:

| Paso | px | Regla |
|---|---|---|
| `2` | 8 | Dentro: icono y texto, label e input |
| `3` | 12 | Dentro: padding vertical de botón e input |
| `4` | 16 | Dentro: padding horizontal de input; antetítulo y título |
| `6` | 24 | Entre: campos, título y párrafo; cards de un grid; padding de card chica; padding de panel en móvil |
| `8` | 32 | Padding de card destacada |
| `12` | 48 | Entre: columnas de un layout; padding del formulario desde `md` |
| `16` | 64 | Entre encabezado y contenido; padding del hero y del panel del anuncio desde `lg`; padding vertical de sección en móvil |
| `24` | 96 | Padding vertical de sección desde `md` |
| `30` | 120 | Padding vertical de sección desde `lg` |

Sección: `py-16 md:py-24 lg:py-30`.

### 3.7 Radios, bordes, sombras y z-index

| Radio | px | Uso |
|---|---|---|
| `rounded-lg` | 8 | Inputs, alertas, imagen del anuncio en móvil |
| `rounded-2xl` | 16 | Cards `inverse` (normas), imagen del anuncio desde `md` |
| `rounded-3xl` | 24 | Cards sobre claro, video, imágenes con texto dentro (About), hero en móvil |
| `rounded-4xl` | 32 | Marcos de foto, hero desde `md`, panel del anuncio, paneles del catálogo, card del formulario |
| `rounded-full` | total | Botones, botón de icono, enlaces del navbar, pestañas, textura del catálogo, spinner, fondo del logo |

Una imagen nunca lleva esquinas rectas. Dentro de un panel, el radio de la imagen es menor que el del panel.

**Bordes:** 1 px en todos los casos. El focus usa un anillo de 2 px con separación de 2 px.

| Sombra | Valor | Uso |
|---|---|---|
| `shadow-raised` | `0 1px 4px 0 rgb(16 44 87 / 0.2)` | Card del formulario y menú móvil abierto |

No hay más sombras. Sobre claro, las cards se separan con `border`; sobre azul, con `surface-inverse-raised`.

| z-index | Uso |
|---|---|
| `z-0` | Overlay de fondo |
| `z-10` | Contenido sobre overlay |
| `z-50` | Navbar y menú móvil |

### 3.8 Breakpoints y layout

| Breakpoint | Desde | Qué cambia |
|---|---|---|
| base | 0 | Una columna, menú móvil, padding lateral de 16 px |
| `sm` | 640 px | Padding lateral de 24 px |
| `md` | 768 px | Grids de 2 columnas; secciones de 96 px |
| `lg` | 1024 px | **Menú de escritorio**; grids de 3 columnas; padding lateral de 32 px; secciones de 120 px |

| Ancho máximo | px | Uso |
|---|---|---|
| `max-w-7xl` | 1280 | Contenedor general, catálogo, panel del anuncio, marcos de foto |
| `max-w-3xl` | 768 | Texto de entrada |
| `max-w-2xl` | 672 | Formulario |

- Área táctil mínima: **44×44 px** (`min-h-11 min-w-11`), aunque el dibujo sea menor.
- El hero no usa el contenedor: ocupa el ancho de la ventana menos un margen de 8 px (base) o 16 px (`md`).
- Las imágenes usan proporción (`aspect-video`), no alturas fijas en px.

### 3.9 Motion

| Uso | Duración | Easing |
|---|---|---|
| Hover, focus, color | 200 ms | `cubic-bezier(0, 0, 0.2, 1)` |
| Abrir o cerrar el menú | 200 ms | `cubic-bezier(0, 0, 0.2, 1)` |
| Entrada al hacer scroll | 600 ms, una sola vez, desplazamiento de 16 px | `cubic-bezier(0, 0, 0.2, 1)` |

- Retraso entre elementos de un grid: 100 ms, con tope de 300 ms.
- No se usa `scale` ni desplazamiento en hover.
- Anima propiedades concretas (`transition-colors`), no `transition-all`.
- Nada avanza solo. El cambio de pestaña es inmediato, sin animación.
- Con `prefers-reduced-motion: reduce` no hay desplazamientos ni scroll suave.

## 4. Componentes

### 4.1 Botón

**Anatomía:** píldora con icono opcional de 20 px, 8 px de separación y texto.

| Variante | Fondo | Texto | Hover | Uso |
|---|---|---|---|---|
| `primary` | `accent` | `text-inverse` | `accent-hover` | **Solo** hero y envío del formulario |
| `secondary` | `primary` | `text-inverse` | `primary-hover` | Navbar, menú móvil y cualquier acción sobre claro |
| `outline` | transparente, borde `primary` | `primary` | `primary-subtle` | Alternativa sobre claro |
| `inverse` | `surface` | `primary` | `primary-subtle` | Sobre foto o azul (anuncio) |

| Tamaño | Alto mínimo | Padding | Texto |
|---|---|---|---|
| `md` | 48 px | 12 × 24 px | `text-base`, 500 |
| `lg` (solo hero) | 60 px | 16 × 32 px | `text-lg`, 500 |

| Estado | Tratamiento |
|---|---|
| Focus | Anillo `focus-ring`, o `focus-ring-inverse` sobre azul o foto |
| Active | `accent-active` en `primary`; las demás conservan su hover |
| Disabled | Opacidad del 50 %, `cursor-not-allowed`, atributo `disabled` |
| Loading | Disabled + spinner de 20 px + "Enviando..."; conserva su ancho |

- ✅ `rounded-full` siempre. `<a>` para navegar, `<button>` para actuar.
- ❌ Botones de esquinas rectas o de 8 px, sombra, degradado, `scale` en hover, dos `primary` juntos.

### 4.2 Botón de icono

- Círculo de 44×44 px, icono de 24 px.
- `aria-label` obligatorio. El icono lleva `aria-hidden="true"`.
- Menú: icono `primary`, abierto o cerrado; hover con fondo `primary-subtle`.
- Variante `outline` (sin uso hoy): fondo `surface`, borde `border-strong`, icono `primary`; hover `primary-subtle`.
- Facebook en el footer: fondo `surface-inverse-raised`; hover con fondo `accent`.

### 4.3 Campo de formulario

**Anatomía:** label, input, ayuda o error.

| Parte | Tokens |
|---|---|
| Label | `text-base`, 500, `text`, a 8 px del input |
| Input | Fondo `surface`, borde `border-strong`, texto `text`, radio de 8 px, padding 12 × 16 px, alto mínimo de 48 px |
| Placeholder | `text-placeholder`; opcional, solo como ejemplo |
| Ayuda | `text-sm`, `text-placeholder` |

| Estado | Tratamiento |
|---|---|
| Focus | Borde `primary` + anillo `focus-ring` |
| Error | Borde `danger`, icono `AlertCircle` de 16 px y mensaje `text-sm` en `danger` |
| Disabled | Fondo `bg-subtle`, opacidad del 50 % |

- `textarea`: 5 filas, `resize-y`.
- `select`: igual que el input, con `ChevronDown` de 20 px a la derecha. Hoy no se usa.
- ✅ Label visible siempre. `autocomplete`: `name`, `email`, `tel`, `address-level2`.
- ❌ Placeholder como sustituto del label.

### 4.4 Card

| Variante | Fondo | Borde | Radio | Padding | Uso |
|---|---|---|---|---|---|
| `default` | `surface` | `border` | 24 px | 24 px | Contenido |
| `feature` | `surface` | `border` | 24 px | 32 px | Misión y Visión |
| `form` | `surface` | `border` + `shadow-raised` | 32 px | 24 px; 48 px desde `md` | Formulario de contacto |
| `inverse` | `surface-inverse-raised` | ninguno | 16 px | 24 px | Normas en Certifications |
| `panel` | `surface-inverse` | ninguno | 32 px | 24 px; 64 px desde `lg` | Anuncio |

- Título: `text-xl` 500 en `primary`. En `feature`, `text-2xl`. En `inverse`, `text-lg` en `highlight`. En `panel`, `text-2xl` en `text-inverse`.
- Texto: `text-muted`. En `inverse`, `text-sm` en `text-inverse-muted`. En `panel`, `text-inverse-muted`.
- Solo las cards **clicables** tienen hover: el borde pasa a `primary`.
- ❌ Fondos translúcidos o `backdrop-blur` detrás de texto. ❌ Hover en cards que no llevan a nada. ❌ Sombra fuera de `form`.

### 4.5 Marco de foto

- Radio de 32 px (24 px en móvil), `overflow-hidden`, sin borde, sombra ni overlay.
- Fotografía sin texto: `object-cover` con proporción fija. Imagen con texto dentro: su proporción original, radio de 24 px, sin recorte. Si el radio toca el texto, se reduce (ver el anuncio en 4.8).
- Video: `aspect-video`, radio de 24 px, con sus controles visibles.
- Ninguna imagen se muestra más ancha que su archivo. Si el marco es mayor, consigue el original en más resolución o reduce el marco.

### 4.6 Encabezado de sección

**Anatomía:** antetítulo, `h2`, párrafo opcional.

| Parte | Sobre claro | Sobre azul |
|---|---|---|
| Antetítulo: `<p>`, `text-sm`, 600 | `accent` | `highlight` |
| `h2`, 500 | `primary` | `text-inverse` |
| Párrafo: `text-xl md:text-2xl`, `max-w-3xl` | `text-muted`, 300 | `text-inverse-muted`, 400 |

- Separación: 16 px, 24 px y 64 px hasta el contenido.
- Alineado a la izquierda en todas las secciones, con el mismo borde que el contenido.
- ❌ Antetítulo como `h3`: rompe el orden de encabezados.

### 4.7 Navbar

- Barra blanca fija arriba (`sticky top-0`), fondo `bg` sólido, 72 px de alto, línea inferior `border`. Ya no va encima de la foto.
- **Desde `lg`:** logo a la izquierda; enlaces a la derecha (`text-base`, 500, `primary`, 44 px de alto, padding lateral de 16 px, `rounded-full`) y botón `secondary`.
- **Antes de `lg`:** logo y botón de icono. El menú abre un panel `surface` con `shadow-raised`, enlaces `primary` de 48 px de alto y un botón `secondary` a lo ancho.
- El logo mide 48 px de alto, va directo sobre el blanco y enlaza a `#`.
- Hover: fondo `primary-subtle`. Sección activa: subrayado de 2 px en `accent` y `aria-current="true"`.
- Botón de menú: `aria-expanded`, `aria-controls` y `aria-label` "Abrir menú" o "Cerrar menú". `Escape` cierra y devuelve el foco.
- El `<nav>` va fuera de `<main>`. Cada `href="#x"` necesita un `id` existente.

### 4.8 Secciones

**Hero**
- La foto actual va en un marco grande: margen de 8 px (16 px desde `md`), radio de 24 px (32 px desde `md`), alto mínimo `min-h-[calc(100svh-6.5rem)]`.
- Texto alineado a la izquierda y abajo, con padding de 24 px (64 px desde `lg`) y el overlay de la sección 3.2.
- Desde `lg`, el borde izquierdo del texto se alinea con el logo del navbar, con 64 px de padding como mínimo: `lg:pl-[max(4rem,calc(50%-38rem))]`. El texto no pasa del 60 % del marco.
- `h1` en `text-inverse`; subtítulo `text-xl md:text-2xl`, 400, en `text-inverse-muted`; un botón `primary` `lg`.
- La foto es decorativa: `alt=""`.
- ❌ Texto con degradado.

**Values**
- `background.jpg` es un fondo abstracto, no una fotografía. Va como fondo de una card `panel` de 32 px de radio, con overlay `primary` al 80 %, proporción `aspect-video md:aspect-[4/1]` y `on-inverse`.
- El encabezado va dentro del panel, en versión sobre azul. Su título es "Misión, Visión, Valores", el mismo texto del menú. Las cards van debajo, sobre blanco.
- Si algún día se cambia por una fotografía, va en marco de foto sin overlay y con el encabezado fuera.
- Misión y Visión: dos cards `feature` lado a lado desde `md`.
- Valores: `<dl>` de 1, 2 y 3 columnas. Cada concepto lleva una línea superior `border` y 24 px de padding arriba; sin card.

**Services (catálogo)**
- Seis pestañas (4.12) que llenan el contenedor general (`max-w-7xl`), a 32 px del `h2`.
- Panel: radio de 32 px, sin borde ni sombra, fondo `surface-inverse` o color del catálogo (3.2). Padding de 32 × 24 px; 64 px desde `lg`, con alto mínimo de 560 px.
- Desde `lg`, dos columnas: textura (370 px) y texto, con 64 px de separación. Antes, textura arriba (240 px como máximo).
- **Textura:** marco blanco en forma de gota con la imagen en un círculo. Las `.webp` de `public/assets/catalogo/` van **siempre dentro del círculo**: sus esquinas traen restos del slide original. Materiales muestra las cinco en franjas.
- **Texto:** el título actual del slide va en la pestaña; `h3` `text-2xl lg:text-4xl` 500 en `text-inverse`; debajo, la descripción en `text-inverse-muted`; después, la lista en `text-inverse` con viñetas de 6 px en `highlight`.
- Listas de más de 8 conceptos: dos columnas desde `md`. El cierre ("…y muchos más") no cuenta como concepto.
- Aros, textura y arco `highlight` son decorativos (`aria-hidden`). El arco no toca el texto: en móvil se ve un cuarto de 40 px de radio; desde `lg`, de 80 px.
- Todo el contenido vive en un solo arreglo en `components/Services.tsx`.

**Announcements**
- Encabezado arriba, fuera del panel y sobre blanco: antetítulo en `accent` y `h2` en `primary`.
- Debajo, card `panel` azul dentro de una sección blanca. Desde `lg`, dos columnas: imagen (7/12) y texto (5/12); antes, imagen arriba.
- La imagen se ve completa y con su proporción original. Excepción de radio: `rounded-lg` en móvil y `rounded-2xl` desde `md`, para que la esquina no toque su texto.
- El párrafo y el botón `inverse` van dentro del panel.

**About**
- Fondo `bg-subtle`. Encabezado arriba. Debajo, imagen y texto en dos columnas desde `lg`, con 48 px de separación.
- La imagen lleva el logo dentro: se ve completa, con radio de 24 px y sin sombra.
- Texto en card `default` y botón `secondary`.

**Certifications**
- Franja azul de lado a lado (`surface-inverse`). Normas en cards `inverse`, en 1, 2 y 3 columnas con 24 px, sin hover.
- Encabezado y modalidades alineados a la izquierda, con iconos de 32 px en `highlight`.

**Contact**
- Fondo `bg-subtle` para que la card `form` destaque. Es la única superficie elevada de la página.
- Desde `lg`, dos columnas: encabezado y datos existentes a la izquierda, formulario a la derecha. Si no hay datos de contacto en la sección, solo el encabezado.
- Botón de envío `primary`, a lo ancho en móvil.
- El envío usa `@emailjs/browser` con las variables de la sección 7.

### 4.9 Alerta

- Icono de 20 px, 8 px de separación, texto `text-base`; padding de 16 px, radio de 8 px, borde de 1 px del color del texto.
- Variantes: `success` (`CheckCircle`), `danger` (`AlertCircle`), `warning` (`AlertTriangle`), `info` (`Info`), con su par de tokens.
- `role="status"` en éxito e información; `role="alert"` en error.
- ❌ Ocultar un error por tiempo.

### 4.10 Footer

- Fondo `surface-inverse`; 1, 2 o 3 columnas (base, `md`, `lg`) con 48 px de separación.
- Títulos `text-xl` 500 en `text-inverse`; enlaces `text-inverse-muted` con 44 px de alto.
- Hover de enlace: `text-inverse` y subrayado. Nunca `accent`.
- Crédito: divisor `border-inverse`; enlace en `highlight`.

### 4.11 Iconografía

- Solo `lucide-react`. Trazo de 1.5 en iconos de 32 y 48 px; por defecto en los demás.
- Tamaños: 16 px (error de campo), 20 px (botón, alerta), 24 px (botón de icono), 32 px (features), 48 px (cards `feature`).
- Color: `primary` sobre claro, `highlight` sobre azul. Sin círculo ni fondo detrás.

### 4.12 Pestañas (Tabs)

`components/ui/Tabs.tsx`. Hoy solo las usa el catálogo.

**Anatomía:** fila de píldoras y, a 24 px, el panel activo.

| Parte | Tratamiento |
|---|---|
| Pestaña | `rounded-full`, 44 px de alto mínimo, padding 8 × 16 px, `text-base` 500, borde de 1 px. Separación de 8 px; en móvil pasan a otra línea |
| Inactiva | Fondo `surface`, borde `border-strong`, texto `primary`; hover `primary-subtle` |
| Activa | Fondo y borde `primary`, texto `text-inverse`, `aria-selected="true"` |
| Focus | Anillo `focus-ring`, en la pestaña y en el panel |

- Roles `tablist` (con `aria-label`), `tab` y `tabpanel`, unidos con `aria-controls` y `aria-labelledby`.
- Teclado: flechas izquierda y derecha (dan la vuelta), `Inicio` y `Fin` cambian de pestaña. `Tab` pasa de la pestaña activa al panel.
- Todos los paneles están en el HTML inicial, los inactivos con `hidden`, para que los buscadores los lean.
- ❌ Avance automático. ❌ Cargar un panel solo al abrirlo. ❌ Fila de pestañas con scroll horizontal.

### 4.13 Componentes sin uso

Tabla, modal, toast y badge no existen en la app. Antes de crear uno, agrégalo aquí.

## 5. Patrones

**Formularios.** Una columna en móvil, dos desde `md`, 24 px de separación. Valida al salir del campo y al enviar. Al fallar, el foco va al primer campo con error. Los datos se borran solo si el envío tuvo éxito.

**Listas y tablas.** Los grids de cards usan 1, 2 y 3 columnas (base, `md`, `lg`) con 24 px. Un texto con varios conceptos va como lista `<dl>`, con término en `text-lg` 500 `primary` y definición en 400 `text-muted`, sin cambiar las palabras. Aplica a Valores.

**Estados vacíos.** Si algún día no hay anuncio vigente, la sección y su enlace del menú no se muestran. El anuncio actual se conserva.

**Carga.** Botón en estado loading. Las imágenes reservan su espacio con `width`/`height` o `aspect-ratio`.

**Errores.** Qué pasó y qué hacer: "No pudimos enviar tu mensaje. Intenta de nuevo." Sin "Oops" ni códigos técnicos.

**Navegación.** Anclas dentro de la página. El navbar es fijo: `scroll-padding-top` en `html` evita que tape los títulos. Los enlaces externos usan `target="_blank"`, `rel="noopener noreferrer"` y avisan "(se abre en otra pestaña)" al lector de pantalla.

**Feedback y confirmaciones.** El resultado se muestra junto al botón con una alerta. No hay toasts ni acciones destructivas que confirmar.

## 6. Accesibilidad

Reglas obligatorias, nivel WCAG 2.2 AA:

1. Los pares de color salen de la tabla 3.4. Un par nuevo se calcula y se agrega.
2. Todo control tiene focus visible de 2 px. Prohibido `outline-none` sin reemplazo.
3. Áreas táctiles de 44×44 px.
4. Todo input tiene `<label>`. Los errores se asocian con `aria-describedby` y `aria-invalid`.
5. Todo control de solo icono tiene `aria-label`.
6. Un `h1`, y encabezados sin saltos.
7. El color nunca es la única señal.
8. Las imágenes informativas describen su contenido; si contienen texto, el `alt` lo incluye. Las decorativas usan `alt=""`.
9. Lo que se mueve solo por más de 5 s se puede pausar.
10. Se respeta `prefers-reduced-motion`.
11. Todo funciona con teclado y con zoom del 200 %.

## 7. Implementación

Tailwind 4 define los tokens en CSS con `@theme`, en `app/globals.css`. Cada `--color-x` crea `bg-x`, `text-x` y `border-x`.

```css
@import "tailwindcss";

@theme {
  --font-sans: "Poppins", sans-serif;

  --color-bg: #ffffff;
  --color-bg-subtle: #f9fafb;
  --color-surface: #ffffff;
  --color-surface-inverse: #102c57;
  --color-surface-inverse-raised: #284168;

  --color-border: #e5e7eb;
  --color-border-strong: #6a7282;
  --color-border-inverse: #284168;

  --color-text: #101828;
  --color-text-muted: #4a5565;
  --color-text-placeholder: #6a7282;
  --color-text-inverse: #ffffff;
  --color-text-inverse-muted: #d9e2ef;

  --color-primary: #102c57;
  --color-primary-hover: #0b1f3f;
  --color-primary-subtle: #eaf0f8;
  --color-accent: #a82419;
  --color-accent-hover: #8b1c13;
  --color-accent-active: #6f160f;
  --color-highlight: #ff9a52;

  /* Exclusivos del catálogo de Services */
  --color-catalog-polymer: #4b4a57;
  --color-catalog-metal: #232323;
  --color-catalog-wood: #7a412c;
  --color-catalog-misc: #4d504e;
  --color-catalog-paper: #6e5128;

  --color-focus-ring: #102c57;
  --color-focus-ring-inverse: #ffffff;

  --color-success: #016630;
  --color-success-bg: #dcfce7;
  --color-warning: #973c00;
  --color-warning-bg: #fef3c6;
  --color-danger: #9f0712;
  --color-danger-bg: #ffe2e2;
  --color-info: #1c4a86;
  --color-info-bg: #eaf0f8;

  --text-sm--line-height: 1.625;
  --text-base--line-height: 1.625;
  --text-lg--line-height: 1.5;
  --text-xl--line-height: 1.4;
  --text-2xl--line-height: 1.33;
  --text-2xl--letter-spacing: -0.01em;
  --text-4xl--line-height: 1.15;
  --text-4xl--letter-spacing: -0.02em;
  --text-5xl--line-height: 1.1;
  --text-5xl--letter-spacing: -0.02em;
  --text-display: 4rem;
  --text-display--line-height: 1.1;
  --text-display--letter-spacing: -0.02em;

  --shadow-raised: 0 1px 4px 0 rgb(16 44 87 / 0.2);

  --default-transition-duration: 200ms;
  --default-transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
}

@layer base {
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 5.5rem;
  }
  body {
    background: var(--color-bg);
    color: var(--color-text);
    font-family: var(--font-sans);
  }
  :focus-visible {
    outline: 2px solid var(--color-focus-ring);
    outline-offset: 2px;
  }
  .on-inverse :focus-visible {
    outline-color: var(--color-focus-ring-inverse);
  }
  ::placeholder {
    color: var(--color-text-placeholder);
    opacity: 1;
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, ::before, ::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
}

@layer components {
  .hero-overlay { background: rgb(16 44 87 / 0.8); }
  @media (width >= 64rem) {
    .hero-overlay {
      background: linear-gradient(
        to right,
        rgb(16 44 87 / 0.9) 0%,
        rgb(16 44 87 / 0.8) 60%,
        rgb(16 44 87 / 0.35) 100%
      );
    }
  }
}
```

Notas:
- **Nombres:** los tokens de texto generan clases como `text-text-muted` y `text-text-inverse`. Es intencional.
- **`tailwind.config.js`:** hoy define los colores y se carga con `@config`. Al migrar se quitan **ambos**, para que no haya dos fuentes de verdad. El naranja `accent_2` deja de existir ahí.
- **Focus sobre azul o foto:** agrega `on-inverse` al contenedor (Hero, panel de Values, panel del anuncio, Certifications, Footer). El navbar es blanco y no la lleva.
- **Fuente:** usa `next/font/google` con los pesos 300, 400, 500 y 600 en lugar del `@import` de Google Fonts. Asigna su variable a `--font-sans`.
- **framer-motion:** el bloque CSS no lo cubre. Envuelve la página en `<MotionConfig reducedMotion="user">` desde un componente cliente.
- **Componentes base:** viven en `components/ui/` (`Button`, `IconButton`, `Field`, `Card`, `PhotoFrame`, `SectionHeading`, `Alert`, `Tabs`). Sustituyen a `.btn-primary`, `.btn-secondary` y `.card`. Se conservan `.container-custom` y `.section-padding`.
- **EmailJS:** el formulario lee `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` y `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`. En local van en `.env.local` (`.env.example` es la plantilla). En producción se definen en el hosting antes del build, porque Next las incluye al compilar.
- **SEO:** dominio, título, descripción e imagen para compartir se definen una sola vez, en `lib/site.ts`. De ahí los leen los metadatos (`app/layout.tsx`), `app/robots.ts`, `app/sitemap.ts` y los datos estructurados.
- **Datos estructurados:** `components/StructuredData.tsx` publica un JSON-LD `Organization` con los servicios del arreglo de `Services.tsx`. Solo lleva datos que ya están en el sitio. No se agrega dirección, teléfono, correo, horario ni reseñas sin que existan, ni se dice que el laboratorio está acreditado o certificado: las normas de Certifications son temas de capacitación.
- **Imagen para compartir:** `public/og-aseca.jpg` (1200×630, menos de 300 KB) se genera con `node scripts/og-image.mjs`. Si cambian la foto, el `h1` o el subtítulo del hero, actualiza los textos del script y vuelve a correrlo. El texto no pasa del 60 % del ancho.
- **Iconos:** viven en `public/favicon/` y se declaran solo en los metadatos y en `site.webmanifest`.

**Agregar un token:** 1) confirma que ninguno existente sirve; 2) agrégalo a `@theme` y a la tabla 3.2; 3) calcula su contraste y agrégalo a 3.4; 4) anótalo en el changelog.

## 8. Auditoría y deuda actual

Estado al cerrar la fase 6 (la fase 5 sigue pendiente). **Resuelto** indica la fase; **Parcial** dice qué falta. La columna "Dónde" conserva las líneas del código auditado (commit `549d6361`).

### Alta

| # | Problema | Dónde | Estado |
|---|---|---|---|
| A1 | El formulario no puede enviar: usa `window.emailjs` y nada lo carga. `@emailjs/browser` está instalado, pero no se importa | `components/Contact.tsx:25,42` | Resuelto (fase 4). Falta probar un envío real y definir las variables en producción |
| A2 | Icono del menú móvil negro sobre azul (1.35 a 2.64), de 24×24 px y sin nombre accesible | `components/Navbar.tsx:65-70` | Resuelto (fase 2) |
| A3 | Campos sin label | `components/Contact.tsx:102-156` | Resuelto (fase 4) |
| A4 | Contraste insuficiente: placeholder 3.98; borde de input 1.47; naranja en card 3.47 y en hover 2.52; hover del footer 1.93 | `Contact.tsx`, `Certifications.tsx:114-116`, `Footer.tsx:65` | Resuelto (fases 1 y 4) |
| A5 | Carrusel sin pausa, con puntos de 12 px sin nombre y texto encimado al de la imagen | `components/Services.tsx:43-101` | Resuelto (fase 3). El carrusel ya no existe desde la 2.1.0 |

### Media

| # | Problema | Dónde | Estado |
|---|---|---|---|
| M1 | `#announcements` no existe como `id` | `Navbar.tsx:14`, `Announcements.tsx:9` | Resuelto (fase 2) |
| M2 | Botones con 3 radios y 2 pesos | `globals.css:25`, `Navbar.tsx:57,90`, `Announcements.tsx:56` | Resuelto (fases 2 a 4) |
| M3 | Cinco tratamientos de card | `Values`, `About`, `Announcements`, `Certifications`, `Contact` | Resuelto (fases 3 y 4) |
| M4 | Valores es un párrafo centrado de 702 px de alto (1280 px de ancho) y 832 px (móvil) | `components/Values.tsx:21` | Resuelto (fase 3) |
| M5 | A 768 px un enlace del menú se parte en 3 líneas | `components/Navbar.tsx:45` | Resuelto (fase 2) |
| M6 | No se respeta `prefers-reduced-motion` | Todos los componentes animados | Resuelto (fases 1 a 4) |
| M7 | Antetítulos como `h3` antes del `h2` | `Services`, `Announcements`, `About`, `Certifications`, `Contact` | Resuelto (fases 3 y 4) |
| M8 | Enlaces de unos 24 px de alto | `Navbar.tsx`, `Footer.tsx` | Resuelto (fases 2 y 4) |
| M9 | Enlace de Facebook sin nombre accesible | `components/Footer.tsx:41-48` | Resuelto (fase 4) |
| M10 | El logo se pierde sobre azul | `Navbar.tsx:35`, `Footer.tsx:29` | Resuelto (fases 2 y 4) |
| M11 | El resultado del envío no se anuncia a lectores de pantalla y desaparece a los 5 s, aun si es error | `Contact.tsx:68,177-189` | Resuelto (fase 4) |

### Baja

| # | Problema | Dónde | Estado |
|---|---|---|---|
| B1 | Código sin uso: `.btn-secondary`, 4 animaciones | `globals.css:28`, `tailwind.config.js:19` | Resuelto (fases 1 y 4) |
| B2 | Imágenes sin uso: `CONSULTA`, `background-video`, `facebook`, `loyalty`, `mission`, `next`, `shared-vision` y, desde la 2.1.0, `slide-1` a `slide-6` (todas `.png`) | `public/assets/` | Pendiente (requiere autorización) |
| B3 | `hover:bg-opacity-90` no existe en Tailwind 4 | `Navbar.tsx:90` | Resuelto (fase 2) |
| B4 | Faltan `og-aseca.jpg` y `safari-pinned-tab.svg` | `app/layout.tsx:23,34,47` | Resuelto (fase 6): la imagen se genera con `scripts/og-image.mjs` y se quitó la referencia al SVG, que no existe |
| B5 | Los iconos del manifest apuntan a la raíz, no a `/favicon/`; `name` está vacío | `public/favicon/site.webmanifest` | Resuelto (fase 6) |
| B6 | `#1E3A44` aparece como "azul corporativo" | `app/layout.tsx:48` | Resuelto (fase 6): se quitó junto con `mask-icon`. `theme-color` usa `#102c57` |
| B7 | Se cargan 8 pesos de Poppins y se usan 4 | `app/globals.css:1` | Resuelto (fase 1) |
| B8 | `quejas-sugerencias.html` es del sitio anterior, sin sus estilos ni scripts en el repo. Fuera de este sistema | raíz | Pendiente |
| B9 | `.next/` está versionado | `.gitignore` | Pendiente |

## 9. Mapeo de migración

Las tablas 9.1 y 9.2 parten del código auditado (commit `549d6361`). Si ya habías aplicado la versión 1.0.0, usa la 9.3.

El mismo valor puede ir a tokens distintos según el fondo: revisa la columna "Contexto".

### 9.1 Color

| Valor actual | Contexto | Token nuevo |
|---|---|---|
| `text-primary` | Títulos | `text-primary` (sin cambio) |
| `bg-primary` | Certifications, Footer | `bg-surface-inverse` |
| `hover:bg-primary/90` | Botón | `hover:bg-primary-hover` |
| `bg-accent` | Botón del hero y de envío | Sin cambio |
| `bg-accent` | Otros botones sobre claro | `bg-primary` |
| `text-accent` | Antetítulos | Sin cambio |
| `text-accent` | Iconos sobre claro | `text-primary` |
| `hover:bg-accent/90`, `hover:bg-opacity-90` | Botón | `hover:bg-accent-hover` |
| `text-accent_2` (`#FF6500`) | Sobre azul | `text-highlight` (`#ff9a52`) |
| `hover:text-accent`, `hover:text-accent/80` | Footer | `hover:text-text-inverse hover:underline` |
| `hover:text-accent` | Menú móvil | `hover:bg-primary-subtle` |
| `text-white` | Sobre azul o rojo | `text-text-inverse` |
| `text-white` | Enlaces del navbar | `text-primary` |
| `text-white` | Encabezado de Values, sobre el panel | `text-text-inverse` |
| `text-white/90`, `/80`, `/70` | Sobre azul | `text-text-inverse-muted` |
| `hover:text-white/80` | Navbar | `hover:bg-primary-subtle` |
| `text-black` | Botón del navbar | `text-text-inverse` |
| `text-black` | Icono de menú y menú móvil | `text-primary` |
| `text-gray-600` | Párrafos | `text-text-muted` |
| `bg-white` | Card, menú, botón `inverse` | `bg-surface` |
| `bg-white` | Botón del navbar | `bg-primary` |
| `bg-white` | Sección | `bg-bg` |
| `bg-white/80 backdrop-blur-sm` | Cards de Values | `bg-surface border border-border` |
| `bg-white/10` | Sobre azul | `bg-surface-inverse-raised` |
| `hover:bg-white/20` | Cards de normas | Eliminar |
| `bg-gray-50` | Sección | `bg-bg-subtle` |
| `hover:bg-gray-100` | Botón `inverse` | `hover:bg-primary-subtle` |
| `hover:bg-gray-100` | Botón del navbar | `hover:bg-primary-hover` |
| `border-gray-200` | Divisor | `border-border` |
| `border-gray-300` | Input | `border-border-strong` |
| `border-white/10` | Divisor del footer | `border-border-inverse` |
| `focus:ring-accent focus:border-transparent` | Input | `focus:border-primary` + anillo global |
| `bg-green-100 border-green-400 text-green-700` | Éxito | `bg-success-bg border-success text-success` |
| `bg-red-100 border-red-400 text-red-700` | Error | `bg-danger-bg border-danger text-danger` |
| `#1E3A44` | `mask-icon` | Eliminado junto con `mask-icon`; `theme-color` usa `#102c57` |

### 9.2 Tipografía, forma y motion

| Valor actual | Contexto | Nuevo |
|---|---|---|
| `text-4xl md:text-6xl lg:text-7xl` | `h1` | `text-4xl md:text-5xl lg:text-display` |
| `text-4xl`, `text-3xl md:text-4xl` | `h2` de About y Announcements | `text-4xl md:text-5xl` |
| `font-bold` | Títulos | `font-medium` |
| `font-semibold` | Botones | `font-medium` |
| `leading-relaxed`, `leading-tight` | Todos | Eliminar: va en el token |
| `text-gradient` | Hero | Eliminar la clase; el texto se queda |
| `text-center` | Encabezados de sección | Eliminar |
| `rounded-md`, `rounded-lg` | Botones | `rounded-full` |
| `rounded-full` | Botón de Announcements | Sin cambio |
| `rounded-lg` | Cards de Values | `rounded-3xl` |
| `rounded-3xl` | Card de Announcements | `rounded-4xl` |
| `shadow-lg`, `shadow-xl`, `shadow-2xl` | Cards e imágenes | Eliminar; cards sobre claro con `border border-border` |
| Sombra actual | Card del formulario | `shadow-raised` |
| `py-10` (40 px) | Encabezado de Announcements | `py-8` |
| `gap-8` | Grids de cards | `gap-6` |
| `h-64 md:h-[400px]` | Anuncio | `aspect-[1200/630]` |
| `md:flex`, `md:hidden` y `768` en el resize | Navbar | `lg:flex`, `lg:hidden` y `1024` |
| `min-h-screen` | Hero | `min-h-[calc(100svh-6.5rem)]` |
| `duration-300` | Hover | Eliminar: 200 ms por defecto |
| `transition-all` | Todos | `transition-colors` |
| `hover:scale-105`, `hover:scale-110` | Botones | Eliminar |
| `hover:-translate-y-1` | Cards | Eliminar |
| `duration: 0.7` y `0.8` | framer-motion | `0.6` |
| Desplazamiento de entrada (`y`, `x`) | framer-motion | `16` |
| `delay: index * 0.2` | Values | `index * 0.1`, tope `0.3` |

### 9.3 De la versión 1.0.0 a la 2.0.0

| Elemento | 1.0.0 | 2.0.0 |
|---|---|---|
| Botones | `rounded-lg`, 600 | `rounded-full`, 500 |
| Rojo | Botón principal de cada bloque e iconos | Botón solo en hero y envío; iconos en `primary` |
| Títulos | 700 | 500 con tracking negativo |
| Párrafo de entrada | 20 px, 400 | 20 a 24 px, 300 |
| `h1` desde `lg` | `text-6xl` (60 px) | `text-display` (64 px) |
| Antetítulo | `text-lg` | `text-sm` |
| Encabezados | Centrados | A la izquierda |
| Cards sobre claro | `rounded-xl`, `shadow-lg` | `rounded-3xl`, `border` |
| Cards de normas | `rounded-xl` | `rounded-2xl` |
| Imágenes | `rounded-2xl`, `shadow-xl` | `rounded-4xl`, o `rounded-3xl` si traen texto; sin sombra |
| Sección desde `lg` | 96 px | 120 px |
| Navbar | Texto blanco sobre la foto, logo en círculo | Barra blanca fija, logo sin círculo |
| Hero | A sangre, overlay uniforme | En marco, overlay en degradado desde `lg` |
| Imagen de Values | Fondo con overlay | Panel con overlay y encabezado; cards debajo |
| Anuncio | Card blanca | Panel azul |
| Catálogo | Carrusel de imágenes, `max-w-4xl` | Pestañas con texto real, `max-w-7xl` (2.1.0) |

### 9.4 Orden de trabajo

1. Tokens de `globals.css`, fuente y componentes de `components/ui/`.
2. Navbar y Hero.
3. Values, Services y Announcements.
4. About, Certifications, Contact y Footer.
5. Revisión: contenido completo (1.1), contraste, teclado, movimiento reducido y anchos de 320, 768, 1024 y 1440 px.
6. SEO e imagen para compartir: metadatos, iconos, robots, sitemap y datos estructurados. Sin cambios de diseño ni de contenido visible.

## 10. Changelog del sistema

| Versión | Fecha | Cambio |
|---|---|---|
| 2.2.0 | 2026-12-28 | Fase 6: metadatos con el dominio `asecalab.com.mx`, imagen para compartir, iconos y manifest corregidos, robots, sitemap y JSON-LD. Sin cambios visuales |
| 2.1.0 | 2026-12-28 | Catálogo de Services: el carrusel de imágenes pasa a pestañas con texto real. Componente Tabs (4.12) y cinco colores exclusivos del catálogo. Se quitan las reglas del carrusel |
| 2.0.0 | 2026-12-28 | Rediseño premium: fotografía en marcos grandes, píldoras, superficies planas, títulos en peso 500, rojo escaso y navbar blanco fijo. Sin cambios de paleta ni de contenido |
| 1.0.0 | 2026-12-28 | Primera versión, basada en la auditoría del commit `549d6361` |

**Decidido por el equipo:**
- Conservar `#102c57` como primario y documentar aparte el azul del logo.
- Dar al sitio un aspecto más premium con la paleta propia, sin eliminar imágenes ni contenido.

**Propuesto en 2.0.0 y abierto a revisión:**
- Limitar el botón rojo al hero y al envío del formulario.
- Navbar blanco fijo en lugar de transparente sobre la foto.
- Imagen de Values como panel del encabezado en lugar de fondo de toda la sección.
- Anuncio en panel azul.
- Encabezados alineados a la izquierda.

**Se mantiene de 1.0.0:**
- Solo modo claro, área táctil de 44 px y menú de escritorio desde 1024 px.
- `highlight` en `#ff9a52`, para cumplir AA sobre las cards azules.
- Focus azul, para no confundirse con un error.
- Sin `scale` ni elevación en hover.

**No se adoptó de la referencia:** la fuente Optimistic VF (es propiedad de Meta), sus azules y morado, los banners y etiquetas de oferta, ni sus componentes de tienda.
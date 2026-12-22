# Plan: nuevo portfolio de Adrián Ramírez

## 1. Contexto
Construir el portfolio bilingüe de `intent/intent.md` según `intent/spec.md` (R1–R16, D1–D6), con el diseño de `referencia/`. Se implementa siguiendo la skill `convenciones-web`.

## 2. Stack y base de partida
- Astro estático, TypeScript estricto, Tailwind 4, scripts nativos, npm, Node 24 (`.nvmrc` y `engines`, igual que Vercel). Versiones exactas, comprobadas en su documentación al instalar.
- Convenciones: skills `convenciones-web` (obligatoria en cada PR, con sus guías de tooling y SEO) y `documentacion-proyecto`.
- Estructura de `convenciones-web`: `src/components/{ui,common,<area>/<feature>}`, `src/data`, `src/lib/<dominio>`, `src/styles`; componentes en PascalCase, carpetas en camelCase e identificadores en inglés.
- Excepciones: el español va sin prefijo (R10), las filas del contenido viven en una colección de Astro y las PR las abre Claude.
- Fuentes por paquetes `@fontsource` (Archivo Black, Manrope 500/700, DM Mono 400/500): resuelve C4.
- Se reutiliza `referencia/solidos.js`, copiado sin cambios a `src/lib/solidos/` con `solidos.d.ts`. Sus riesgos se cubren fuera del archivo: ids tipados y `luz` acotada.
- Del portfolio anterior (solo lectura) salen textos (`src/data/`) e imágenes (`public/media/`), nunca código.

## 3. Orden del trabajo: 7 PR desde `dev`

Cada PR sale de `origin/dev` actualizado, pasa `npm run check`, deja la documentación al día y la fusiona Adrián.

### PR 1 · `feature/andamiaje`
Proyecto Astro, tooling, `npm run check` (formato, lint, `astro check`, tests), tokens del diseño en `src/styles/global.css`, fuentes, `BaseLayout`, i18n (`es` sin prefijo, `en` en `/en/`) con mapa de rutas en `src/lib/i18n/`, `README.md`, `AGENTS.md`, `CLAUDE.md` y hooks (`.env`, formato, aviso de documentación), probados con rutas de Windows.

### PR 2 · `feature/contenido` (R5–R7, R10) · necesita 1
Colección en `src/content/projects/` con esquema que exige es y en. Cuatro proyectos. Imágenes en `src/assets/projects/`, sin EXIF; la captura de d-Portfolio se recorta antes de entrar en el repo (C1). Las imágenes de terceros solo entran cuando Adrián confirme que puede mostrarlas (C8); hasta entonces, solo las propias.

### PR 3 · `feature/portada` (R1–R4, R9, R15) · necesita 2
`Header` (hora de Valencia solo en cliente, ES/EN), índice en acordeón, sólido generado en compilación y recalculado en cliente con un `requestAnimationFrame`, titular, «Escríbeme». Sin JavaScript, las cuatro filas enlazan a su proyecto.

### PR 4 · `feature/proyecto` (R5–R7, R15) · necesita 3
Una plantilla para las cuatro fichas en ambos idiomas; ficha fija desde 1040 px; Automatizaciones con tres casos y su sólido; filas sin dato no se pintan.

### PR 5 · `feature/bio` (R8, R16) · necesita 3
Bio (retrato, frase, ciudad, correo, LinkedIn, GitHub, tres áreas) y 404 bilingüe.

### PR 6 · `feature/publicacion` (R11–R14) · necesita 4 y 5
Metadatos, `hreflang`, Open Graph, sitemap y robots en `src/lib/seo/`; redirecciones de `/chiclin/` y `/en/chiclin/` en `vercel.json`; `SITE_URL` obligatorio en la compilación de producción.

### Pasos manuales
1. Antes de PR 1: conectar el repo al proyecto `ar-portfolio` de Vercel (rama de producción `main`), para tener vista previa en cada PR.
2. Aportar capturas de Neural y DK, datos de 2.4 del spec.
3. Comprar el dominio y asignarlo en Vercel.
4. Proteger `main` y `dev` en GitHub, si no está hecho.
5. Aprobar el paso de `dev` a `main`.

### PR 7 · `feature/animaciones` (R17) · necesita 6
Enrutador de cliente de Astro (sin recarga ni parpadeo) con transiciones de vista: sólido, título, cabecera y marca del menú compartidos, empuje entre Trabajos y Bio y revelados por máscara. Se descartaron GSAP y las transiciones entre documentos, que recargan la página.

## 4. Trazabilidad requisito → PR
| R1–R4 | R5–R7 | R8 | R9 | R10 | R11–R14 | R15 | R16 |
|---|---|---|---|---|---|---|---|
| 3 | 2 y 4 | 5 | 3 | 1 y 2 | 6 (se cuidan desde 1) | 3 y 4 | 5 |

## 5. Datos
Solo datos profesionales de Adrián, publicados a propósito. No se recogen datos de visitantes, no hay secretos ni `.env`. El nombre de la clienta de d-Portfolio no se escribe en ningún archivo, test ni commit.

## 6. Riesgos y alternativas descartadas
- **Paso más arriesgado:** el sólido en móvil real (135 KB por SVG y recálculo en el hilo principal). Se prueba en PR 3; si va lento, paso mayor en móvil.
- `ar-portfolio-psi.vercel.app` sirve hoy la web anterior: se sustituye al pasar `dev` a `main`, nunca antes.
- Publicar imágenes en un repo público no se deshace (C8).
- Descartado: Next.js (sin backend), GSAP y React (el diseño no los necesita).

## 7. Bloqueos de publicación
- Dominio elegido (C6): la compilación de producción falla sin `SITE_URL`.
- Permisos de terceros confirmados (C8).
- Sin huecos del tipo `[CLIENTE]`: test que falla si queda un texto entre corchetes de ese tipo en el contenido.
- Imágenes sin EXIF: test sobre `src/assets/`.
- Nombre de la clienta: revisión visual de cada imagen (no se puede automatizar sin escribirlo).

## 8. Verificación de extremo a extremo
En cada PR: `npm run check` y tests de `src/lib/` (i18n, rutas, solidos, esquema). Una vez, con todo en `dev` y sobre la vista previa de Vercel: Playwright (acordeón, cambio de idioma, sin JavaScript, 404), capturas a 320/390/768/1024/1040/1440 sin desbordes, axe, Lighthouse móvil ≥ 90 con LCP < 2,5 s y prueba en un móvil real.

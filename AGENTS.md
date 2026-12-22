# AGENTS.md

## Proyecto

Portfolio estático bilingüe con Astro, TypeScript y Tailwind 4. Arranque y comandos en [README.md](README.md).

## Requisitos y plan

`intent/spec.md` (requisitos) e `intent/plan.md` (PR). Antes de cada tarea, localiza su paso en el plan.

## Convenciones

Sigue la skill `convenciones-web`. Excepciones:

- El español va sin prefijo y el inglés en `/en/`; las rutas salen de `src/lib/i18n/routes.ts`.
- Las páginas cambian sin recargar (`ClientRouter`): los scripts corren una sola vez, así que lo que prepare una página va en `src/lib/transitions/startPages.ts`.
- `referencia/solidos.js` se copia sin cambios; no se formatea ni se revisa con lint.

## Datos

- El repo es público. Sin secretos ni `.env`.
- El nombre de la clienta de d-Portfolio no se escribe en ningún archivo, test ni commit: es «DK.».
- Las imágenes de terceros entran solo con su permiso confirmado.

## Verificación

`npm run check` al terminar cada tarea.

## Git

- Ramas `feature/<tema>` desde `origin/dev`; PR contra `dev`. Nunca push directo a `main` ni `dev`, `--force` ni tags.
- Las ramas fusionadas se borran.
- `dev` pasa a `main` solo con aprobación de Adrián. `main` es producción.
- Commits y PR firmados solo por Adrián, sin líneas de coautoría.

## Documentación

- Solo se documenta lo que el código no dice: qué es el proyecto, cómo arrancarlo y desplegarlo, convenciones propias y el porqué de decisiones no evidentes.
- Cada dato vive en un solo sitio: README.md (personas), AGENTS.md (agentes), docs/decisions/ (porqués). En los demás se enlaza, no se copia.
- Una tarea que cambie comandos, estructura, variables de entorno, despliegue o convenciones actualiza los documentos afectados en esa misma tarea.
- Lo obsoleto se borra: el historial está en git. Sin secciones «antes/ahora», tachados ni carpetas de archivo.
- No se crean documentos nuevos sin preguntar.
- Si un documento contradice al código o a lo observado en una prueba, se corrige o se borra. Un manual escrito leyendo el código no prueba que algo funcione.
- Al cerrar una funcionalidad, revisar la documentación con el subagente `documentador` si está disponible.

# Spec: nuevo portfolio de Adrián Ramírez

- **Intent:** [intent.md](intent.md) · **Estado:** listo para revisión
- **Skills aplicadas:** mi-estilo-visual, convenciones-web
- **Diseño:** [referencia/portfolio.md](../referencia/portfolio.md) y sus capturas. Este spec solo recoge lo que las cambia o completa.

## 1. Requisitos

### Portada

- **R1. Índice de cuatro proyectos** (Ombra, Chiclin, Neural, Automatizaciones), con uno siempre abierto. Aceptación: cada fila es un botón con `aria-expanded`, funciona con teclado y al abrirla cambian el sólido y el titular. El desplegable lleva solo las tecnologías entre corchetes y «Ver proyecto», o «Próximamente» sin enlace si el proyecto aún no tiene página.
- **R2. Sólido en matriz de puntos,** uno por proyecto, con la luz siguiendo al cursor. Aceptación: el sólido inicial llega en el HTML y se ve entero, con el fondo de puntos hasta los bordes; la luz solo se mueve con ratón y sin movimiento reducido.
- **R3. Identidad y contacto a la vista** (D5): nombre completo, rol, «Escríbeme» y cambio de idioma. «Escríbeme» es un enlace de correo con asunto prefijado en el idioma de la página. Aceptación: se ven sin desplazarse a 1440 y a 390 px.
- **R4. Una columna (por debajo de 960 px):** titular, índice y sólido, con el sólido ocupando el alto que sobre. En tablet, las tecnologías y «Ver proyecto» van en una línea.

### Proyecto

- **R5. Una página por proyecto** con titular, ficha (cliente, año, servicio, papel, estado, tecnología), dos frases y, debajo del sólido, dos o tres datos en grande: una cifra o una palabra y una frase que la explica. Chiclin lleva en su lugar tres filas: problema, solución y resultado; Neural, el índice de sus webs y el recorrido de un contacto hasta Salesforce. Una fila de la ficha sin dato no se pinta y cada valor acaba en punto. Si el proyecto tiene web pública, se enlaza. Aceptación: desde 960 px la ficha queda fija, con el sólido en el mismo hueco que en la portada y lo demás debajo; en una columna van titular, ficha y texto, el sólido con el alto que tenía en la portada y después lo demás.
- **R6. Imágenes:** como mucho una captura de móvil y una de escritorio por proyecto, enmarcadas con filete sobre el fondo liso y en blanco y negro. La ficha se ve completa sin ella y ninguna lleva metadatos EXIF ni muestra caras.
- **R7. Automatizaciones** sale en la portada como «Próximamente», sin página ni entrada en el sitemap (`comingSoon`), hasta que lleguen sus casos. Después usa la misma página, con un caso en cada dato en grande y sin captura.

### Bio y navegación

- **R8. Bio:** retrato (solo la cara, en semitono con la trama de los sólidos), una frase, ciudad, contacto (correo, LinkedIn y GitHub) y tres áreas (D6).
- **R9. Cabecera:** logo AR (también es el favicon y va en la imagen para compartir), `[VALENCIA]` con la hora de `Europe/Madrid`, menú y cambio de idioma. La hora se pinta solo en el navegador.
- **R10. Español e inglés.** Español sin prefijo e inglés en `/en/`. Aceptación: el cambio lleva a la página equivalente y la compilación falla si falta una traducción.

- **R17. Movimiento:** las líneas y los contenidos se desplazan, siempre opacos: nunca se desvanecen y reaparecen. Entre Trabajos y Bio la página nueva empuja a la anterior. De la portada a una ficha (y al volver) no hay empuje: el sólido se queda en el mismo sitio y tamaño y solo cambia de color; la franja del título de la portada se hunde o sale de su hueco entera, sobre las imágenes de la ficha, y la columna se releva de lado (lo nuevo entra pegado a lo que sale, sin hueco, solape ni fundido), hacia la izquierda al abrir la ficha y hacia la derecha al volver. En una columna no hay franja: el titular se queda y va de un sitio a otro, y el sólido hace lo mismo. La cabecera se queda quieta. Los enlaces van subrayados con una fila de cuadrados que, al señalarlos, se funde mientras aparece detrás una trama. En la portada, las filas cambian de alto sin que se mueva el final de la lista; el título y la marca naranja del número nuevos empujan a los anteriores según el orden de la lista, y la imagen no se mueve: la anterior se desvanece y la nueva se pinta en cuadros del centro hacia fuera (vale para sólidos y fotos); en dos columnas, la última línea de la lista coincide con la que separa el sólido del título. En la portada, la rueda o deslizar el dedo pasa al proyecto siguiente o anterior, de uno en uno. Al volver a la portada sigue abierto el último proyecto elegido o visto. La página no se recarga al navegar (enrutador de cliente de Astro, sin más librerías); sin JavaScript los enlaces cargan como siempre. Los enlaces a páginas externas abren en pestaña nueva. Aceptación: con movimiento reducido no hay ninguna animación.
- **R18. Alto de pantalla:** la página nunca es más alta que el dispositivo; la cabecera queda arriba y cada vista se ajusta. Si el contenido no cabe (móviles bajos, zoom), se desplaza solo la zona de contenido.
- **R16. Página 404** en los dos idiomas.

### No funcionales

- **R11. Sin JavaScript** se pueden leer las páginas y llegar a cada proyecto.
- **R12. Accesibilidad:** contraste AA en el texto, foco visible, objetivos de 44 px y enlace para saltar al contenido. El naranja nunca es la única señal.
- **R13. SEO:** título, descripción y Open Graph por página e idioma, con imagen para compartir; `hreflang`, sitemap y `robots.txt`.
- **R14. Rendimiento:** web estática, con fuentes e imágenes propias. Aceptación: Lighthouse móvil de 90 o más y LCP por debajo de 2,5 s.
- **R15. Titulares:** ninguno desborda ni parte una palabra a 320, 390, 1040 y 1440 px, en los dos idiomas. «Automatizaciones.» va en una línea.

## 2. Diseño

### 2.1 Arquitectura

- **Stack (D1):** Astro estático, TypeScript estricto, Tailwind 4, scripts nativos y Vercel. Sin React, GSAP ni adaptador. Next.js se descarta porque no hay backend ni zona privada.
- **Contenido:** una colección de Astro con un archivo por proyecto (orden, sólido, rutas, textos es/en, imágenes) y esquema que valida la compilación.
- **Sólidos:** `solidos.js` se copia a `src/lib/`, con sus tipos aparte, y solo cambian las composiciones (cada una sale de la marca de su proyecto). La compilación genera el sólido inicial y el navegador calcula los demás al elegirlos, con un `requestAnimationFrame` pendiente como máximo.
- **Rutas:**

| Español | Inglés |
|---|---|
| `/` | `/en/` |
| `/ombra/`, `/chiclin/`, `/neural/` | `/en/ombra/`, `/en/chiclin/`, `/en/neural/` |
| `/automatizaciones/` | `/en/automations/` |
| `/sobre-mi/` | `/en/about/` |

### 2.2 Interfaz

El diseño de referencia, con los cambios de R3, R4, R9 y R15.

### 2.3 Contenido por proyecto

| Proyecto | Cliente | Año | Tecnología | Imágenes disponibles |
|---|---|---|---|---|
| Ombra | Por confirmar | 2026 | Next.js, TypeScript, PostgreSQL, n8n, Claude | Conversación en el móvil y panel, con datos de ejemplo |
| Chiclin | Producto propio | 2026 | Next.js, React, Tailwind, Supabase, PostgreSQL, Gemini | Pantalla de inicio |
| Neural | Neural | 2025 | Next.js, Salesforce (leads) | Ninguna |
| Automatizaciones | Por confirmar | Por confirmar | n8n, Power Automate | Ninguna |

Automatizaciones:

1. Altas y bajas automáticas en una escuela de cursos.
2. Seguimiento y recordatorios de inscripciones a inauguraciones y centros, y de nuevos leads.
3. Validación de archivos: se sube, se extraen los datos esenciales y se valida sin intervención.

### 2.4 Datos pendientes

- Dominio, y cliente de Ombra (C6, C7).
- Servicio y año donde faltan.
- Rol, frase de Bio y forma exacta del nombre completo.
- Si la página de Ombra enlaza su web.

## 3. Restricciones del intent y cómo se cumplen

| Restricción | Cómo se cumple |
|---|---|
| Dirección estable | D2 |
| Sin métricas ni responsabilidades inventadas | Textos tomados del portfolio anterior y de lo que confirme Adrián |
| Sin caras | R6 |
| Solo se reutiliza `solidos.js` | 2.1 |

## 4. Áreas de preocupación

| # | Preocupación | Propuesta | ¿Bloquea publicar? |
|---|---|---|---|
| C2 | Ombra tiene el repo privado y este es público | Contar solo lo que ve un visitante y la tecnología general | No |
| C3 | Automatizaciones no tiene imágenes | Publicarlo solo con sólido, ficha y texto | No |
| C4 | Faltan las fuentes DM Mono y Manrope 500 y 700 | Añadirlas en local con su licencia | Sí |
| C5 | Sin analítica no se sabe qué mensajes llegan del portfolio | Asunto prefijado en el enlace de correo | No |
| C6 | No está elegido el dominio propio | Elegirlo y comprarlo antes de poner el enlace en el CV | Sí |
| C7 | No está confirmado si Ombra es producto propio o de un cliente | No mostrar cliente hasta saberlo | No |
| C8 | Se publican trabajos de terceros: automatizaciones de una escuela | Confirmar que se pueden mostrar antes de subir las imágenes | Sí |

## 5. Decisiones

- **D1** (2026-12-22): el stack de 2.1.
- **D2** (2026-12-22): el enlace del CV es un dominio propio.
- **D3** (2026-12-22): fichas con menos de cuatro imágenes si faltan.
- **D5** (2026-12-22): la portada añade nombre completo, rol, «Escríbeme» y ES/EN.
- **D6** (2026-12-22): Bio con tres áreas (producto y diseño, desarrollo, automatizaciones) y correo, LinkedIn y GitHub.

## 6. Fuera de este spec

Lo que el intent deja fuera, y animaciones más allá de las de R17 y la luz del sólido.

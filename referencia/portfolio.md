# Portfolio: cómo está montado y por qué

Guía para llevar el diseño a código. Las capturas están en `capturas/`: las de escritorio a 1440 px de ancho y las de móvil a 390 px, todas al doble de resolución. `solidos.js` contiene el dibujo de los sólidos, sin dependencias.

## La idea

La web se lee como una ficha técnica: índice numerado, filetes, datos en monoespaciada y un solo color de acento. La imagen principal no es una foto, sino una composición de sólidos Bauhaus dibujada con una matriz de puntos. **Cada proyecto tiene su composición**, así que la ilustración también identifica lo que has elegido.

De las capturas de Eli Zapa sale la estructura: lista desplegable a la izquierda, pieza visual a la derecha y ficha de proyecto partida en dos. Las esquinas redondeadas, los objetos escaneados y la monoespaciada como letra principal se han sustituido, porque no encajan con tu estilo.

## Pantallas

| Captura | Pantalla | Qué mirar |
|---|---|---|
| `01-portada.png` | Portada | Estado inicial, proyecto 01 abierto |
| `02` a `04` | Portada | Al elegir otro proyecto cambian el sólido y el titular |
| `05-portada-luz-cursor.png` | Portada | La luz cuando el cursor está arriba a la derecha |
| `06-proyecto.png` | Proyecto | Página completa |
| `07-bio.png` | Bio | Página completa |
| `08` a `10` | Móvil | Las tres pantallas en una columna |

## Base visual

### Color

| Uso | Valor |
|---|---|
| Fondo, salvia pálido | `#DDE0D8` |
| Texto, filetes y puntos | `#131412` |
| Acento, naranja | `#EE4B1F` |
| Huecos de imagen | `#C6CABF`, `#D1D5CB`, `#B9BEB1` |

El naranja aparece a dos escalas: mínimo en el número activo y el menú, y a bloque completo solo en la portada del proyecto. Si se usa en más sitios, deja de señalar. Sobre naranja, el texto va siempre en negro.

### Tipografía

| Familia | Uso | Tamaños |
|---|---|---|
| Archivo Black | Titulares y nombre | Portada `clamp(40px, 7.4vw, 108px)` · Proyecto `clamp(52px, 5.5vw, 80px)` · Bio `clamp(80px, 23vw, 336px)` · Cabecera 26 px |
| Manrope 500 y 700 | Texto, menú, etiquetas | 16, 18, 20 y 28 px |
| DM Mono 400 y 500 | Solo datos: hora, números, servicio, valores de la ficha | 14 y 16 px |

Los titulares llevan el espaciado cerrado (`-0.045em`; en Bio, `-0.03em`, porque a ese tamaño las letras llegaban a tocarse) y punto final.

### Retícula

- Márgenes laterales de 32 px. Filas del índice de 60 px. Cabecera de 73 px, con su filete.
- Filetes de 1 px en negro, de borde a borde. Separan los bloques, por eso no hay tarjetas, sombras ni esquinas redondeadas.

| Pantalla | Columnas a 1440 px | Pasa a una columna por debajo de |
|---|---|---|
| Portada | 400 + 1040 px | 960 px |
| Proyecto | 440 + 1000 px | 1040 px |
| Bio | Tres: retrato, contacto y áreas | 1160 px, la tercera baja |

## Piezas

- **Cabecera.** Nombre, `[MADRID][hora]` y menú. La hora es la de Madrid (`Europe/Madrid`) y cambia cada segundo. El cuadrado naranja marca la sección.
- **Índice.** Acordeón con siempre un proyecto abierto. Cada fila es un `<button>` con `aria-expanded`. Dentro van la imagen cuadrada y «Ver proyecto».
- **Sólido.** Un SVG con un único `<path>`.
- **Titular del proyecto.** Debajo del sólido, cambia con el índice. «Proyecto cuatro.» va algo más pequeño (`clamp(36px, 6.4vw, 92px)`) para caber en una línea.
- **Ficha.** Una `<dl>` con filetes: cliente, año, servicio y tecnología. En escritorio se queda fija mientras pasan las imágenes.

El proyecto activo es el único estado de la portada: de él dependen la fila abierta, el sólido y el titular.

## El sólido

`dibujarSolido(id, luz, paso)` devuelve el atributo `d` del `<path>`:

```jsx
<svg viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <path d={dibujarSolido(1)} fill="currentColor" />
</svg>
```

1. Una cámara recorre una cuadrícula de 96 × 56 puntos y calcula qué superficie ve cada uno.
2. Según la luz que recibe, el punto se dibuja como un cuadrado más grande (sombra) o más pequeño (luz).
3. Todos los cuadrados van en un solo `<path>`, para no crear 5.376 elementos.

**Por qué calculado y no una imagen.** Es nítido a cualquier tamaño, hereda el color (negro sobre salvia o sobre naranja) y la luz puede moverse. Además, añadir un proyecto es añadir una línea en `ESCENAS`.

**La luz.** Sigue al cursor sobre el dibujo:

```js
luz.x = ((clientX - left) / width) * 2.6 - 1.3;
luz.y = 1.45 - ((clientY - top) / height) * 0.85;
```

Agrupa los movimientos con `requestAnimationFrame`. Las superficies se calculan una vez por composición y quedan guardadas; al mover la luz solo se recalculan las sombras, unos 10-20 ms en las pruebas.

**Altura.** En la portada llena lo que queda de pantalla: `max(340px, calc(100vh - 122px - clamp(40px, 7.4vw, 108px)))`. En Proyecto, `clamp(320px, 40vw, 580px)`.

## Qué cambiar al pasarlo a código

- **Portada en móvil.** El sólido y el titular quedan debajo del índice, así que al elegir un proyecto el cambio ocurre fuera de la vista. Conviene ponerlos encima, con el sólido a unos 260 px de alto.
- **Ficha fija.** El prototipo la fija desde 1000 px, pero las dos columnas empiezan en 1040 px. Usa 1040 px en ambos.
- **Titulares reales.** Los tamaños están ajustados a «Proyecto uno.». Un nombre largo necesitará dos líneas o un tamaño menor.
- **Primera carga.** Genera el `d` inicial en el servidor o en la compilación: no depende del navegador y evita que el sólido aparezca tarde. La hora, en cambio, solo en el cliente, para que no difiera del HTML servido.
- **Rutas.** En el prototipo los cuatro proyectos llevan a la misma ficha. En código, una ruta por proyecto que lea título, datos, imágenes y composición de una sola lista.

## Contenido pendiente

- Nombre, cliente, año, servicio y tecnología de cada proyecto, y dos frases sobre qué problema había y qué resolviste.
- Imágenes: cuadrada para el índice, 16:10 para la principal y dos en 4:5.
- Retrato, correo y una frase sobre ti.
- Confirmar la ciudad y las cuatro áreas (diseño web, desarrollo, interfaz, identidad), que son una suposición.

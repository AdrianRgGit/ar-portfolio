# Intent: nuevo portfolio de Adrián Ramírez

- **Estado:** pendiente de aprobación (el merge lo pasa a Diseñar)
- **Fuente:** [referencia/portfolio.md](../referencia/portfolio.md) (diseño) y el portfolio anterior, en la carpeta local `ar-portfolio-anterior`, de solo lectura (contenido)

## Problema

Adrián busca empleo y necesita un portfolio que enlazar en su CV, que enseñe su trabajo y que facilite escribirle.

## Resultado propuesto

Un portfolio en español e inglés, con español por defecto, con el diseño de ficha técnica de la carpeta `referencia/`.

## Criterio de éxito

Que le escriban. Se cuentan los mensajes sobre ofertas de empleo que llegan a través del portfolio. Valor esperado: al menos uno en los tres meses siguientes a publicar.

## Usuarios y sistemas afectados

- Quien selecciona candidatos y llega desde el CV.
- El CV de Adrián, que enlaza el portfolio.

## Funcionalidades principales

Imprescindible:

1. Ver cuatro proyectos: Ombra, d-Portfolio, Neural y Automatizaciones. El cuarto se ve igual que los demás y cuenta varias automatizaciones distintas.
2. Saber quién es Adrián y qué hace, desde Valencia, España.
3. Contactar con él.
4. Cambiar entre español e inglés.

## Restricciones

- El enlace se pone en el CV: la dirección tiene que ser estable.
- No se inventan métricas, resultados ni responsabilidades.
- La clienta de d-Portfolio aparece solo como «DK.».
- Las imágenes de los proyectos evitan las caras. Excepción ya elegida: la portada de Neural.
- Solo se reutiliza `solidos.js` como código. Del portfolio anterior se toma contenido e imágenes.

## Datos personales

Se publican el nombre, el retrato, la ciudad, el correo y los enlaces profesionales de Adrián. No se recogen datos de visitantes.

## Decisiones

- 2026-12-22: el objetivo principal es conseguir empleo.
- 2026-12-22: español por defecto e inglés.
- 2026-12-22: se muestran Ombra, d-Portfolio, Neural y Automatizaciones, esta última como cuarto proyecto. Chiclin no se muestra.
- 2026-12-22: la ciudad que se muestra es Valencia, España.

## Fuera de alcance

- Captar clientes freelance como objetivo principal.
- Formulario de contacto y analítica de visitas.
- Otros idiomas.

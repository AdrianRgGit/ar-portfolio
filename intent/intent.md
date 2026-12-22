# Intent: nuevo portfolio de Adrián Ramírez

- **Estado:** pendiente de aprobación (el merge lo pasa a Diseñar)
- **Fuente:** [referencia/portfolio.md](../referencia/portfolio.md) (diseño) y el portfolio anterior, en la carpeta local `ar-portfolio-anterior`, de solo lectura (contenido)

## Problema

Adrián busca empleo y necesita un portfolio que enlazar en su CV, que enseñe su trabajo y que facilite escribirle.

## Resultado propuesto

Un portfolio en español e inglés, con español por defecto, con el diseño de ficha técnica de la carpeta `referencia/`.

## Criterio de éxito

Que le escriban. Se cuentan los mensajes sobre ofertas de empleo que llegan a través del portfolio. El valor esperado está pendiente (ver Preguntas abiertas).

## Usuarios y sistemas afectados

- Quien selecciona candidatos y llega desde el CV.
- El CV de Adrián, que enlaza el portfolio.

## Funcionalidades principales

Imprescindible:

1. Ver los proyectos: Ombra, d-Portfolio y Neural.
2. Saber quién es Adrián y qué hace, incluidas las automatizaciones.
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
- 2026-12-22: se muestran Ombra, d-Portfolio, Neural y las automatizaciones; estas últimas no son un proyecto concreto.

## Preguntas abiertas

1. ¿Qué valor marca el éxito? Propuesta: al menos un mensaje sobre una oferta en los tres meses siguientes a publicar.
2. ¿Dónde se muestran las automatizaciones? Propuesta: como área en Bio, junto a producto y desarrollo, y no como cuarto proyecto.
3. ¿Qué ciudad se muestra? El diseño pone Madrid y el portfolio anterior, Valencia.
4. ¿Chiclin queda fuera? Está en el portfolio anterior y no en la lista.

## Fuera de alcance

- Captar clientes freelance como objetivo principal.
- Formulario de contacto y analítica de visitas.
- Otros idiomas.

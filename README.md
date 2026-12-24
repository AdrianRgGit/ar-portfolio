# ar-portfolio

Portfolio bilingüe (español e inglés) de Adrián Ramírez. Web estática con Astro y Tailwind.

## Arrancar

Requiere Node 24.

```powershell
npm install
npm run dev
```

## Comandos

| Comando           | Qué hace                     |
| ----------------- | ---------------------------- |
| `npm run check`   | Formato, lint, tipos y tests |
| `npm run build`   | Compila la web en `dist/`    |
| `npm run preview` | Sirve lo compilado           |

## Carpetas

- `src/`: la web (`pages`, `layouts`, `components`, `data`, `lib`, `styles`).
- `referencia/`: diseño de partida.
- `intent/`: intent, spec y plan.

## Despliegue

Vercel. `main` es producción. La dirección pública sale de la variable `SITE_URL` (p. ej. `https://midominio.es`), que hay que definir al poner un dominio propio; sin ella se usa la dirección de producción que da Vercel. En las vistas previas se usa la de cada despliegue.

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

Vercel. `main` es producción y su compilación exige la variable `SITE_URL` con el dominio público (p. ej. `https://midominio.es`); sin ella falla a propósito. En las vistas previas se usa la dirección que da Vercel.

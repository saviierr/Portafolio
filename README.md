# Portafolio de Savier Torres Soto

Una página con tres proyectos que se pueden ver, probar y entender por dentro. El botón **Boceto** muestra cómo está hecho cada uno.

## Proyectos que muestra

- **PrediVenta:** estima las ventas de una tienda.
- **Piano virtual con IA:** se toca en el aire, frente a dos cámaras. En la página hay una simulación de una octava.
- **Este portafolio:** compara la versión anterior con la actual.

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org) 22.12 o posterior.

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre la página mientras la editas |
| `npm run lint` | Busca errores en el código |
| `npm run build` | Genera la versión final en `dist/` |
| `npm run preview` | Muestra la versión final |

## Cómo está organizado

| Carpeta o archivo | Contenido |
|---|---|
| `src/data/portfolio.js` | Todos los textos y enlaces. Para cambiar el contenido, basta con editar este archivo |
| `src/components/` | Cabecera, portada, proyectos, habilidades, sobre mí y contacto |
| `src/components/vistas/` | La visualización de cada proyecto |
| `public/CV-SavierTorresSoto.pdf` | El CV que se descarga. Para actualizarlo, reemplaza el archivo sin cambiarle el nombre |
| `src/styles/base.css` | Colores, letra y botones |

## Hecho con

React, Vite y CSS propio con variables. El nombre de la portada se dibuja con Canvas y las notas del piano se generan con Web Audio. La letra es [Recursive](https://www.recursive.design), con licencia OFL y recortada a los caracteres del español.

## Autoría

Savier Torres Soto definió el contenido, eligió la dirección de diseño y revisó cada etapa. El código se hizo con ayuda de IA.

El piano parte de [virtualpiano](https://github.com/mherreradsci/virtualpiano), de mherreradsci.

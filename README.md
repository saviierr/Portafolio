# Mi portafolio

Soy Savier Torres Soto y estudio Ingeniería en TI en Loja, Ecuador. Hice esta página para mostrar tres de mis proyectos de forma que se puedan ver, probar y entender por dentro. El botón **Boceto** muestra cómo está hecho cada uno.

**[Ver el portafolio en línea](https://savier-torres.onrender.com/)**

## Mis proyectos

- **PrediVenta:** una aplicación que estima cuánto venderá cada familia de productos en cada tienda.
- **Piano virtual con IA:** un piano que se toca en el aire, frente a una o dos cámaras. En la página puse una simulación de una octava.
- **Este portafolio:** comparo mi versión anterior con la actual.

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
| `public/vista-previa.png` | La imagen que aparece al compartir el enlace |
| `src/styles/base.css` | Colores, letra y botones |

## Con qué lo hice

Usé React, Vite y CSS propio con variables. Dibujo el nombre de la portada con Canvas y genero las notas del piano con Web Audio. La letra es [Recursive](https://www.recursive.design), con licencia OFL; la recorté a los caracteres del español para que cargue más rápido.

## Cómo trabajé

Definí el contenido, elegí la dirección de diseño y revisé cada etapa. Escribí el código con ayuda de IA.

Para el piano partí de [virtualpiano](https://github.com/mherreradsci/virtualpiano), un proyecto abierto de mherreradsci, y le agregué mis aportes.

## Contacto

savidev@gmail.com

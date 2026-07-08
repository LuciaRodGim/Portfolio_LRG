# Portfolio — Lucía Rodríguez Giménez

Portfolio profesional construido con **React + Vite + Tailwind CSS**, bilingüe (ES/EN) con selector de idioma, y listo para desplegar en **GitHub Pages**.

## Estructura

```
portfolio/
├── src/
│   ├── App.jsx        ← Componentes y secciones de la página
│   ├── content.js      ← TODO el texto en español e inglés (edita aquí)
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── .github/workflows/deploy.yml   ← Despliegue automático
```

## 1. Instalación local

Necesitas [Node.js](https://nodejs.org/) (versión 18 o superior).

```bash
npm install
npm run dev
```

Esto abre el sitio en `http://localhost:5173` con recarga en caliente.

## 2. Personalizar contenido

Todo el texto (español e inglés) está en **`src/content.js`**. Es un objeto con dos claves, `es` y `en`. Cambia ahí los textos, no en `App.jsx`.

### Rellenar los enlaces de proyectos

En `src/content.js`, dentro de `projects.items`, cada proyecto tiene:

```js
repo: "https://github.com/lucia-rod03/gestion-citas-hospitalarias",
demo: "#",
```

Sustituye `repo` por la URL real de tu repositorio y `demo` por el enlace a la demo en vivo (si la tienes). Si no hay demo, puedes ocultar ese enlace eliminando el bloque correspondiente en `ProjectCard` dentro de `App.jsx`.

Hazlo tanto en el bloque `es` como en el bloque `en` (los enlaces normalmente son los mismos en ambos).

### Foto de perfil (opcional)

Actualmente el diseño no incluye foto (la metáfora del pipeline ocupa ese espacio). Si quieres añadir tu foto:
1. Copia la imagen a `public/foto.jpg`.
2. En `App.jsx`, dentro de `PipelineHero`, añade un `<img src="/foto.jpg" ... />` donde prefieras.

## 3. Desplegar en GitHub Pages

### Opción A — Repositorio de proyecto (ej. `github.com/lucia-rod03/portfolio`)

Tu sitio quedará en `https://lucia-rod03.github.io/portfolio/`.

1. Edita `vite.config.js` y cambia:
   ```js
   base: './',
   ```
   por:
   ```js
   base: '/portfolio/',
   ```
   (sustituye `portfolio` por el nombre exacto de tu repositorio).

2. Sube el proyecto a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Portfolio inicial"
   git branch -M main
   git remote add origin https://github.com/lucia-rod03/portfolio.git
   git push -u origin main
   ```

3. En GitHub: **Settings → Pages → Source → GitHub Actions**.

4. El workflow `.github/workflows/deploy.yml` se ejecutará automáticamente en cada `push` a `main` y publicará el sitio. Puedes ver el progreso en la pestaña **Actions** del repositorio.

### Opción B — Repositorio de usuario (`lucia-rod03.github.io`)

Si el repositorio se llama exactamente `lucia-rod03.github.io`, tu sitio quedará en `https://lucia-rod03.github.io/` directamente.

En ese caso, deja `vite.config.js` como está (`base: './'`) — no hace falta cambiar nada.

## 4. Build manual (sin GitHub Actions)

Si prefieres generar los archivos estáticos tú misma:

```bash
npm run build
```

Esto crea la carpeta `dist/` con el sitio ya compilado, listo para subir a cualquier hosting estático.

## Notas de diseño

El hilo visual de toda la página es la metáfora de **bronze → silver → gold**, las capas de transformación de datos que describes en tu experiencia en Accenture. Aparece en el hero como pieza central y se refleja en pequeños detalles de color a lo largo del sitio (ámbar para fechas, teal como acento de interacción).

Tipografías: **Space Grotesk** (títulos), **Inter** (cuerpo), **JetBrains Mono** (metadatos, stacks técnicos, fechas) — cargadas desde Google Fonts en `index.html`.

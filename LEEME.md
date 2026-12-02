# Portafolio de Camila — versión React

Mismo diseño, ahora hecho con React + Vite.

## Dónde cambiar las cosas
- **Proyectos:** `src/data/projects.js` (copia un bloque y cambia los datos).
- **Formulario → Gmail:** `src/config.js` (pega tu Access Key de web3forms.com).
- **Colores y estilos:** `src/styles.css`.
- **Fotos y videos:** carpeta `public/` (mismas rutas que antes, por ejemplo `public/Rines/videoRines.mp4`).

## Comandos (en la terminal de VS Code, Ctrl + ñ)
- `npm install`  → solo la primera vez.
- `npm run dev`  → ver el sitio en tu computador (abre el enlace `localhost`).
- `npm run build` → genera la versión final (carpeta `dist`).

## Publicar
Al hacer Commit + Push, GitHub la publica sola (workflow en `.github/workflows/deploy.yml`).
Solo la primera vez: en GitHub → tu repositorio → Settings → Pages → Source: **GitHub Actions**.

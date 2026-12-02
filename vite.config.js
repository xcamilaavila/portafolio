import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' hace que el sitio funcione en GitHub Pages (xcamilaavila.github.io/portafolio/)
export default defineConfig({ plugins: [react()], base: './' });

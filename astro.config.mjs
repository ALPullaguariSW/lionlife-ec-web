// astro.config.mjs
// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite'; // <-- ESTA ES LA LÍNEA CORRECTA PARA TU PROYECTO

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()] // <-- Y ESTA ES LA CONFIGURACIÓN CORRECTA
  }
});
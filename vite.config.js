import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Keep every image as its own cacheable file instead of base64 text inside the
    // JavaScript bundle, so the bundle stays small and the page becomes usable sooner.
    assetsInlineLimit: 0,
  },
});

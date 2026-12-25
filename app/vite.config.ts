import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// gunjannnn30.github.io is served from the domain root, so the base is "/".
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    target: 'es2019',
    assetsInlineLimit: 2048,
    assetsDir: '',
    cssCodeSplit: false,
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// On GitHub Pages the app lives at /Exchange/, so the build uses that base path.
// The dev server and tests keep using /.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/Exchange/' : '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/tests/setup.js',
  },
}));

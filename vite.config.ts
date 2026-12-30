import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le site est servi sous https://<compte>.github.io/bolt-portfolio/
export default defineConfig({
  plugins: [react()],
  base: '/bolt-portfolio/',
});

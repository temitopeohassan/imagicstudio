import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Migrated from Create React App. CRA compiled JSX inside plain `.js` files;
// Vite/esbuild only treats `.jsx`/`.tsx` as JSX by default. These options tell
// esbuild to parse `.js` files under src/ as JSX so the existing files build
// unchanged. New files may use either `.js` or `.jsx`.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000, open: true, allowedHosts: ['imagicstudio.co'] },
  preview: { allowedHosts: ['imagicstudio.co'] },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
});

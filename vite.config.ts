import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';
import { defineConfig, type Plugin } from 'vite';

function excalidrawlibPlugin(): Plugin {
  return {
    name: 'excalidrawlib-json',
    transform(code, id) {
      if (id.endsWith('.excalidrawlib')) {
        return { code: `export default ${code}` };
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), excalidrawlibPlugin()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
  build: {
    target: 'es2022',
  },
  esbuild: {
    target: 'es2022',
  },
  optimizeDeps: {
    esbuildOptions: {
      target: 'es2022',
    },
  },
});

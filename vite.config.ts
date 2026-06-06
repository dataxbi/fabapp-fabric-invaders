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
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!/[\\/]node_modules[\\/]/.test(id)) return;
          const moduleId = id.replace(/\\/g, '/');
          if (moduleId.includes('/node_modules/phaser/')) return 'phaser';
          if (moduleId.includes('/node_modules/@microsoft/rayfin')) return 'rayfin';
          if (
            moduleId.includes('/node_modules/react/') ||
            moduleId.includes('/node_modules/react-dom/') ||
            moduleId.includes('/node_modules/react-router-dom/')
          ) return 'react';
          return;
        },
      },
    },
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

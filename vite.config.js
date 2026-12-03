import { defineConfig } from 'vite';

export default defineConfig({
  server: { host: '0.0.0.0' },
  build: {
    target: 'es2022',
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-engine': ['three'],
          'zip-tools': ['jszip'],
          'transformers-engine': ['@huggingface/transformers']
        }
      }
    }
  }
});

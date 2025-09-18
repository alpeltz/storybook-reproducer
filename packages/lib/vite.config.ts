import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import { defineConfig } from 'vite';
export default defineConfig(({ command }) => ({
  build: {
    emptyOutDir: false,
    minify: false,
    sourcemap: true,
    outDir: 'dist',
    lib: {
      entry: './src/lib/index.ts',
      formats: ['es'],
      fileName: '[name]',
    },
    rollupOptions: {
      output: {
        preserveModules: true,
        exports: 'named'
      },
    },
  },

  plugins: [vue()],

  root: '.',
  resolve: {
    ...(command === 'serve'
      ? {
          alias: {
            '@apeltz/exported': resolve('../exports/src/index.ts'),
          },
        }
      : {}),
  },
}));

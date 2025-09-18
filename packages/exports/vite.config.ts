import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { nodeExternals } from 'rollup-plugin-node-externals';
import { resolve } from 'path';

export default defineConfig(({ command }) => ({

  build: {
    minify: false,
    sourcemap: true,
    outDir: 'dist',
    lib: {
      entry: './src/index.ts',
      formats: ['es'],
      fileName: '[name]',
      cssFileName: 'style',
    },
    rollupOptions: {
      output: {
        preserveModules: true,
        exports: 'named',
      },
    },
  },
  plugins: [nodeExternals(), vue()],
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

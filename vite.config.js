import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        axborot: resolve(__dirname, 'axborot.html'),
        talabalar: resolve(__dirname, 'talabalar.html'),
        konservatoriya: resolve(__dirname, 'konservatoriya.html'),
        ilmiy: resolve(__dirname, 'ilmiy.html'),
        talim: resolve(__dirname, 'talim.html'),
        tadbirlar: resolve(__dirname, 'tadbirlar.html'),
        yangiliklar: resolve(__dirname, 'yangiliklar.html'),
      },
    },
  },
});

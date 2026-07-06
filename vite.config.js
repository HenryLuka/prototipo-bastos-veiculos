import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/prototipo-bastos-veiculos/', // Ensures correct paths for GitHub Pages
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        sobre: resolve(__dirname, 'sobre.html'),
        estoque: resolve(__dirname, 'estoque.html'),
        ficha_cadastral: resolve(__dirname, 'ficha-cadastral.html'),
        contato: resolve(__dirname, 'contato.html'),
        veiculo: resolve(__dirname, 'veiculo.html'),
      },
    },
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';

export default defineConfig({
  plugins: [react(), vanillaExtractPlugin()],
  server: {
    proxy: {
      '/api/gallery-images': {
        target: 'https://photography-muthu.vercel.app',
        changeOrigin: true,
        secure: true,
      },
    },
  },
});

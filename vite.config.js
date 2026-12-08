import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite 配置：默认端口 5173，允许局域网访问方便手机端自测
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
});

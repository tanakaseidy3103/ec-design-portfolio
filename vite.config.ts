import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' でビルド成果物をサブディレクトリやローカルファイルでも開けるようにする
export default defineConfig({
  base: './',
  plugins: [react()],
});

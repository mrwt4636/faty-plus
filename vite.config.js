import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE PATH
// './' means "relative paths". It works on GitHub Pages (https://USERNAME.github.io/REPO-NAME/),
// on any other static host, and when you open the built files from a folder.
// If you ever want the classic GitHub Pages setting instead, replace it with your repo name,
// with a slash on both sides, for example: base: '/faty-plus-site/'
export default defineConfig({
  base: './',
  plugins: [react()],
});

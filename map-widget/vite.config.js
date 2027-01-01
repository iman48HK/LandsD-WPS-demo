import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Builds the official LandsD map component into static/map so the no-build
// prototype can embed it. Relative base keeps asset URLs working under any host path.
export default defineConfig({
  base: './',
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('arcgis-')
        }
      }
    })
  ],
  build: {
    outDir: '../static/map',
    emptyOutDir: true,
    chunkSizeWarningLimit: 8000
  }
});

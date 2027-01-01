import { createApp } from 'vue';
import App from './App.vue';

// ArcGIS CSS must be global for the map widgets to render.
import '@arcgis/core/assets/esri/themes/light/main.css';

createApp(App).mount('#app');

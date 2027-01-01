<template>
  <MapComponent
    ref="mapRef"
    :lang="lang"
    :user-data="userData"
    :map-config="mapConfig"
    @gis-response="onGisResponse"
  />
</template>

<script setup>
// Host page for the official LandsD MapComponent. It runs inside an iframe on the
// public waiver form and exchanges messages with the parent page:
//   parent -> map : { type: 'wps-map-lang', lang } | { type: 'wps-map-clear' }
//   map -> parent : { type: 'wps-map-ready' } | { type: 'wps-map-response', data, geometry }
import { ref, onMounted, onBeforeUnmount } from 'vue';
import MapComponent from './components/MapComponent.vue';

const params = new URLSearchParams(location.search);
const initial = params.get('lang');
const lang = ref(['en', 'tc', 'sc'].includes(initial) ? initial : 'en');
const mapRef = ref(null);
const userData = ref({});
const mapConfig = ref({ initialZoom: 17, center: [114.2061, 22.2936] });

const post = (message) => {
  if (window.parent && window.parent !== window) window.parent.postMessage(message, location.origin);
};

const onGisResponse = (data, geometry) => {
  post({ type: 'wps-map-response', data, geometry: geometry || null });
};

const onMessage = (event) => {
  if (event.origin !== location.origin || !event.data || typeof event.data !== 'object') return;
  if (event.data.type === 'wps-map-lang' && ['en', 'tc', 'sc'].includes(event.data.lang)) lang.value = event.data.lang;
  if (event.data.type === 'wps-map-clear') mapRef.value?.clearSelection();
};

onMounted(() => {
  window.addEventListener('message', onMessage);
  post({ type: 'wps-map-ready' });
  // The parent form script may attach its listener after this iframe has loaded.
  setTimeout(() => post({ type: 'wps-map-ready' }), 800);
  setTimeout(() => post({ type: 'wps-map-ready' }), 2500);
});
onBeforeUnmount(() => window.removeEventListener('message', onMessage));
</script>

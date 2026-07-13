<script setup lang="ts">
import 'leaflet/dist/leaflet.css';
import type * as LType from 'leaflet';

/**
 * Interactive shop-location picker. Click the map or drag the pin to set the
 * coordinates; an address search (OpenStreetMap Nominatim, no API key) and a
 * "use my location" button are provided as shortcuts. Leaflet is imported
 * dynamically so it never runs during SSR (it touches `window`).
 */
const props = withDefaults(
  defineProps<{
    lat: number | null;
    lng: number | null;
    heightClass?: string;
  }>(),
  { heightClass: 'h-72' }
);
const emit = defineEmits<{ 'update:lat': [number]; 'update:lng': [number] }>();

const { t } = useI18n();
const toast = useToast();

// Default view: Bouïra, Algeria — a sensible center before a pin is set
const DEFAULT = { lat: 36.3745, lng: 3.9024 };

const mapEl = ref<HTMLElement>();
const searchQuery = ref('');
const searching = ref(false);
const locating = ref(false);

let L: typeof LType | null = null;
let map: LType.Map | null = null;
let marker: LType.Marker | null = null;
let internalUpdate = false;

function round(n: number) {
  return Math.round(n * 1e6) / 1e6;
}

function commit(lat: number, lng: number) {
  internalUpdate = true;
  emit('update:lat', round(lat));
  emit('update:lng', round(lng));
  nextTick(() => (internalUpdate = false));
}

const pinSvg = `
<svg width="30" height="40" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">
  <path d="M15 0C6.7 0 0 6.7 0 15c0 10.5 15 25 15 25s15-14.5 15-25C30 6.7 23.3 0 15 0z" fill="#004890"/>
  <circle cx="15" cy="15" r="6" fill="#F0C048"/>
</svg>`;

onMounted(async () => {
  L = ((await import('leaflet')) as any).default ?? (await import('leaflet'));
  if (!mapEl.value || !L) return;

  const hasPin = props.lat != null && props.lng != null;
  const start: [number, number] = hasPin
    ? [props.lat!, props.lng!]
    : [DEFAULT.lat, DEFAULT.lng];

  map = L.map(mapEl.value, { attributionControl: true }).setView(start, hasPin ? 15 : 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 19,
  }).addTo(map);

  const icon = L.divIcon({
    html: pinSvg,
    className: 'location-pin',
    iconSize: [30, 40],
    iconAnchor: [15, 40],
  });
  marker = L.marker(start, { draggable: true, icon }).addTo(map);

  marker.on('dragend', () => {
    const p = marker!.getLatLng();
    commit(p.lat, p.lng);
  });
  map.on('click', (e: LType.LeafletMouseEvent) => {
    marker!.setLatLng(e.latlng);
    commit(e.latlng.lat, e.latlng.lng);
  });

  // If no pin yet, seed one at the default center so the value is usable
  if (!hasPin) commit(DEFAULT.lat, DEFAULT.lng);

  // Leaflet mis-measures inside freshly-rendered flex/grid containers
  setTimeout(() => map?.invalidateSize(), 250);
});

onBeforeUnmount(() => {
  map?.remove();
  map = null;
  marker = null;
});

// Keep the marker in sync when the parent number inputs change
watch(
  () => [props.lat, props.lng] as const,
  ([la, ln]) => {
    if (internalUpdate || !map || !marker || la == null || ln == null) return;
    marker.setLatLng([la, ln]);
    map.panTo([la, ln]);
  }
);

async function search() {
  const q = searchQuery.value.trim();
  if (!q) return;
  searching.value = true;
  try {
    const res = await $fetch<Array<{ lat: string; lon: string }>>(
      'https://nominatim.openstreetmap.org/search',
      { query: { q, format: 'json', limit: 1 } }
    );
    if (res?.[0]) {
      const lat = parseFloat(res[0].lat);
      const lng = parseFloat(res[0].lon);
      marker?.setLatLng([lat, lng]);
      map?.setView([lat, lng], 16);
      commit(lat, lng);
    } else {
      toast.warning(t('settings.locationPicker.notFound'));
    }
  } catch {
    toast.error(t('settings.locationPicker.searchFailed'));
  } finally {
    searching.value = false;
  }
}

function useMyLocation() {
  if (!import.meta.client || !navigator.geolocation) {
    toast.error(t('settings.locationPicker.geoUnavailable'));
    return;
  }
  locating.value = true;
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      marker?.setLatLng([latitude, longitude]);
      map?.setView([latitude, longitude], 16);
      commit(latitude, longitude);
      locating.value = false;
    },
    () => {
      toast.error(t('settings.locationPicker.geoDenied'));
      locating.value = false;
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}
</script>

<template>
  <div class="space-y-2">
    <!-- Search + my location -->
    <div class="flex flex-wrap gap-2">
      <form class="relative flex-1" @submit.prevent="search">
        <Icon
          name="lucide:search"
          class="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 ltr:left-3 rtl:right-3"
        />
        <input
          v-model="searchQuery"
          type="search"
          :placeholder="t('settings.locationPicker.searchPlaceholder')"
          class="h-9 w-full rounded-md border border-gray-200 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3"
        >
      </form>
      <UiButton type="button" variant="outline" size="sm" class="h-9 shrink-0" :loading="searching" @click="search">
        {{ t('settings.locationPicker.search') }}
      </UiButton>
      <UiButton type="button" variant="ghost" size="sm" class="h-9 shrink-0" :loading="locating" @click="useMyLocation">
        <Icon name="lucide:locate-fixed" class="h-4 w-4 ltr:mr-1.5 rtl:ml-1.5" />
        {{ t('settings.locationPicker.myLocation') }}
      </UiButton>
    </div>

    <!-- Map -->
    <ClientOnly>
      <div
        ref="mapEl"
        class="w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-100"
        :class="heightClass"
        :aria-label="t('settings.locationPicker.mapLabel')"
      />
      <template #fallback>
        <div
          class="flex w-full items-center justify-center rounded-lg border border-gray-200 bg-gray-50"
          :class="heightClass"
        >
          <Icon name="lucide:map" class="h-8 w-8 text-gray-300" />
        </div>
      </template>
    </ClientOnly>

    <p class="text-xs text-gray-500">{{ t('settings.locationPicker.hint') }}</p>
  </div>
</template>

<style>
/* Leaflet's div-icon wrapper adds a white box by default; keep it transparent */
.location-pin {
  background: transparent;
  border: 0;
}
</style>

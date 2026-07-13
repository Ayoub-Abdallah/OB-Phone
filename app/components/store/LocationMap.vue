<script setup lang="ts">
/**
 * Shop location map: an OpenStreetMap embed (no API key) pinned to the
 * coordinates configured in Settings → Online store, with a Google Maps
 * directions link. The iframe mounts only when scrolled near the viewport
 * so it never competes with the initial page load.
 */
const props = defineProps<{ lat: number; lng: number }>();
const { t } = useI18n();

const el = ref<HTMLElement>();
const visible = ref(false);

onMounted(() => {
  if (!el.value || !('IntersectionObserver' in window)) {
    visible.value = true;
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        visible.value = true;
        observer.disconnect();
      }
    },
    { rootMargin: '400px' }
  );
  observer.observe(el.value);
  onBeforeUnmount(() => observer.disconnect());
});

const embedUrl = computed(() => {
  const d = 0.008;
  const bbox = [props.lng - d, props.lat - d, props.lng + d, props.lat + d].join('%2C');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${props.lat}%2C${props.lng}`;
});

const directionsUrl = computed(
  () => `https://www.google.com/maps/dir/?api=1&destination=${props.lat}%2C${props.lng}`
);
</script>

<template>
  <div ref="el" class="overflow-hidden rounded-4xl border border-gray-100 bg-gray-50">
    <div class="relative aspect-[16/9] w-full sm:aspect-[21/9]">
      <iframe
        v-if="visible"
        :src="embedUrl"
        class="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        :title="t('store.location.mapTitle')"
      />
      <div v-else class="absolute inset-0 flex items-center justify-center">
        <Icon name="lucide:map" class="h-8 w-8 text-gray-300" />
      </div>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
      <p class="flex items-center gap-2 text-sm text-gray-600">
        <Icon name="lucide:map-pin" class="h-4 w-4 shrink-0 text-cobalt-600" />
        <slot />
      </p>
      <a
        :href="directionsUrl"
        target="_blank"
        rel="noopener"
        class="flex h-10 items-center gap-2 rounded-full bg-cobalt-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700"
      >
        <Icon name="lucide:navigation" class="h-4 w-4" />
        {{ t('store.location.directions') }}
      </a>
    </div>
  </div>
</template>

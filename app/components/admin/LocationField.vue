<script setup lang="ts">
/**
 * Shop-location field: a large inline map picker with an "expand" button that
 * opens a full-size popup picker, plus precise latitude/longitude inputs
 * below. Search and "use my location" live inside the picker itself, so they
 * are available both inline and in the popup. All three surfaces bind to the
 * same lat/lng, so they stay in sync.
 */
const props = defineProps<{ lat: number | null; lng: number | null }>();
const emit = defineEmits<{ 'update:lat': [number]; 'update:lng': [number] }>();

const { t } = useI18n();

const lat = computed({
  get: () => props.lat,
  set: (v) => emit('update:lat', v as number),
});
const lng = computed({
  get: () => props.lng,
  set: (v) => emit('update:lng', v as number),
});

const popupOpen = ref(false);

const inputClass =
  'h-9 w-full rounded-md border border-gray-200 px-3 text-sm font-mono focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100';
</script>

<template>
  <div class="space-y-3">
    <!-- Inline picker (large) with an expand-to-popup control. Hidden while
         the popup is open: Leaflet map controls use z-index 1000 and would
         otherwise paint over the modal. -->
    <div v-show="!popupOpen" class="relative">
      <AdminLocationPicker
        v-model:lat="lat"
        v-model:lng="lng"
        height-class="h-80 sm:h-96"
      />
      <button
        type="button"
        class="absolute right-2 top-2 z-[500] flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm ring-1 ring-gray-200 backdrop-blur transition-colors hover:bg-white"
        @click="popupOpen = true"
      >
        <Icon name="lucide:maximize-2" class="h-3.5 w-3.5" />
        {{ t('settings.locationPicker.expand') }}
      </button>
    </div>

    <!-- Precise coordinates -->
    <div class="grid grid-cols-2 gap-3">
      <div>
        <label class="mb-1 block text-xs font-medium text-gray-500" for="lf-lat">
          {{ t('settings.storefront.mapLat') }}
        </label>
        <input id="lf-lat" v-model.number="lat" type="number" step="0.000001" :class="inputClass" placeholder="36.374500" dir="ltr">
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-gray-500" for="lf-lng">
          {{ t('settings.storefront.mapLng') }}
        </label>
        <input id="lf-lng" v-model.number="lng" type="number" step="0.000001" :class="inputClass" placeholder="3.902400" dir="ltr">
      </div>
    </div>

    <!-- Popup: full-size picker -->
    <UiModal
      :open="popupOpen"
      :title="t('settings.locationPicker.popupTitle')"
      size="2xl"
      @close="popupOpen = false"
    >
      <AdminLocationPicker
        v-if="popupOpen"
        v-model:lat="lat"
        v-model:lng="lng"
        height-class="h-[65vh]"
      />
      <template #footer>
        <div class="flex justify-end">
          <UiButton @click="popupOpen = false">{{ t('settings.locationPicker.done') }}</UiButton>
        </div>
      </template>
    </UiModal>
  </div>
</template>

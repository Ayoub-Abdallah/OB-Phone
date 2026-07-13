<script setup lang="ts">
import type { BannerSlide } from '~~/server/database/schema';
import type { BannerView } from '~/components/store/HeroBanner.vue';

definePageMeta({ layout: 'admin' });

const { t } = useI18n();
const toast = useToast();
const router = useRouter();

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const { data: slides, refresh: refreshSlides } = await useFetch<BannerSlide[]>('/api/banner');
const { data: rawSettings, refresh: refreshSettings } = await useFetch<any>('/api/settings', {
  key: 'settings-banner-page',
});

const globals = reactive({
  bannerEnabled: false,
  bannerMode: 'slideshow' as 'single' | 'slideshow',
  bannerInterval: 6,
  bannerOverlayOpacity: 45,
});
watch(
  rawSettings,
  (s) => {
    if (!s) return;
    globals.bannerEnabled = !!s.bannerEnabled;
    globals.bannerMode = s.bannerMode === 'single' ? 'single' : 'slideshow';
    globals.bannerInterval = Math.round((s.bannerInterval || 6000) / 1000);
    globals.bannerOverlayOpacity = s.bannerOverlayOpacity ?? 45;
  },
  { immediate: true }
);

const savingGlobals = ref(false);
async function saveGlobals() {
  savingGlobals.value = true;
  try {
    await $fetch('/api/settings', {
      method: 'POST',
      body: {
        bannerEnabled: globals.bannerEnabled,
        bannerMode: globals.bannerMode,
        bannerInterval: Math.max(2500, globals.bannerInterval * 1000),
        bannerOverlayOpacity: globals.bannerOverlayOpacity,
      },
    });
    await refreshSettings();
    toast.success(t('settings.banner.globalsSaved'));
  } catch (e: any) {
    toast.error(e?.data?.message || t('settings.banner.saveFailed'));
  } finally {
    savingGlobals.value = false;
  }
}

// ---------------------------------------------------------------------------
// Internal route options for the "Explore more" CTA
// ---------------------------------------------------------------------------
const { data: categories } = useFetch('/api/shop/categories', { key: 'shop-categories' });
const internalRoutes = computed(() => [
  { label: t('settings.banner.routeHome'), value: '/' },
  { label: t('settings.banner.routeShop'), value: '/shop' },
  { label: t('settings.banner.routeCart'), value: '/cart' },
  ...(categories.value || []).map((c) => ({
    label: `${t('settings.banner.routeCategory')}: ${c.name}`,
    value: `/category/${c.slug}`,
  })),
]);

// ---------------------------------------------------------------------------
// Slide editing (local drafts keyed by slide id)
// ---------------------------------------------------------------------------
interface SlideDraft {
  headline: string;
  subheadline: string;
  textPosition: string; // '<top|middle|bottom>-<start|center|end>'
  cta1Label: string;
  cta1Url: string;
  cta2Label: string;
  cta2Kind: 'internal' | 'external';
  cta2Url: string;
  active: boolean;
}
const drafts = reactive<Record<string, SlideDraft>>({});

watch(
  slides,
  (list) => {
    for (const s of list || []) {
      if (!drafts[s.id]) {
        drafts[s.id] = {
          headline: s.headline || '',
          subheadline: s.subheadline || '',
          textPosition:
            !s.textPosition || ['start', 'center', 'end'].includes(s.textPosition)
              ? `middle-${s.textPosition || 'center'}`
              : s.textPosition,
          cta1Label: s.cta1Label || '',
          cta1Url: s.cta1Url || '/shop',
          cta2Label: s.cta2Label || '',
          cta2Kind: s.cta2External ? 'external' : 'internal',
          cta2Url: s.cta2Url || '',
          active: !!s.active,
        };
      }
    }
  },
  { immediate: true }
);

const busy = ref<string | null>(null);

async function saveSlide(id: string) {
  const draft = drafts[id];
  if (!draft) return;
  busy.value = id;
  try {
    const form = new FormData();
    form.append('headline', draft.headline);
    form.append('subheadline', draft.subheadline);
    form.append('textPosition', draft.textPosition);
    form.append('cta1Label', draft.cta1Label);
    form.append('cta1Url', draft.cta1Url);
    form.append('cta2Label', draft.cta2Label);
    form.append('cta2Url', draft.cta2Url);
    form.append('cta2External', String(draft.cta2Kind === 'external'));
    form.append('active', String(draft.active));
    await $fetch(`/api/banner/${id}`, { method: 'PUT', body: form });
    await refreshSlides();
    toast.success(t('settings.banner.slideSaved'));
  } catch (e: any) {
    toast.error(e?.data?.message || t('settings.banner.saveFailed'));
  } finally {
    busy.value = null;
  }
}

async function replaceImage(id: string, e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  busy.value = id;
  try {
    const optimized = await downscaleImage(file, 1920);
    const form = new FormData();
    form.append('image', optimized);
    await $fetch(`/api/banner/${id}`, { method: 'PUT', body: form });
    await refreshSlides();
    toast.success(t('settings.banner.imageReplaced'));
  } catch (err: any) {
    toast.error(err?.data?.message || t('settings.banner.saveFailed'));
  } finally {
    busy.value = null;
    (e.target as HTMLInputElement).value = '';
  }
}

async function removeSlide(id: string) {
  busy.value = id;
  try {
    await $fetch(`/api/banner/${id}`, { method: 'DELETE' });
    delete drafts[id];
    await refreshSlides();
    toast.success(t('settings.banner.slideDeleted'));
  } finally {
    busy.value = null;
  }
}

async function moveSlide(index: number, direction: -1 | 1) {
  const list = [...(slides.value || [])];
  const target = index + direction;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target]!, list[index]!];
  await $fetch('/api/banner/reorder', {
    method: 'PUT',
    body: { orderedIds: list.map((s) => s.id) },
  });
  await refreshSlides();
}

// New slide
const adding = ref(false);
const newImageInput = ref<HTMLInputElement>();
async function addSlide(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  adding.value = true;
  try {
    const optimized = await downscaleImage(file, 1920);
    const form = new FormData();
    form.append('image', optimized);
    form.append('cta1Label', t('store.home.heroCtaShop'));
    form.append('cta1Url', '/shop');
    await $fetch('/api/banner', { method: 'POST', body: form });
    await refreshSlides();
    toast.success(t('settings.banner.slideAdded'));
  } catch (err: any) {
    toast.error(err?.data?.message || t('settings.banner.saveFailed'));
  } finally {
    adding.value = false;
    if (newImageInput.value) newImageInput.value.value = '';
  }
}

// ---------------------------------------------------------------------------
// Live preview: current drafts + unsaved globals
// ---------------------------------------------------------------------------
const preview = computed<BannerView>(() => ({
  enabled: true,
  mode: globals.bannerMode,
  interval: Math.max(2500, globals.bannerInterval * 1000),
  overlayOpacity: globals.bannerOverlayOpacity,
  slides: (slides.value || [])
    .filter((s) => drafts[s.id]?.active !== false)
    .map((s) => ({
      id: s.id,
      imageUrl: s.imageUrl,
      headline: drafts[s.id]?.headline || null,
      subheadline: drafts[s.id]?.subheadline || null,
      textPosition: drafts[s.id]?.textPosition || 'middle-center',
      cta1Label: drafts[s.id]?.cta1Label || null,
      cta1Url: drafts[s.id]?.cta1Url || '/shop',
      cta2Label: drafts[s.id]?.cta2Label || null,
      cta2Url: drafts[s.id]?.cta2Url || null,
      cta2External: drafts[s.id]?.cta2Kind === 'external',
    })),
}));

// 3x3 text position grid (start/end are logical, so RTL mirrors)
const positionGrid = [
  'top-start', 'top-center', 'top-end',
  'middle-start', 'middle-center', 'middle-end',
  'bottom-start', 'bottom-center', 'bottom-end',
] as const;

function positionLabel(pos: string): string {
  const [v, h] = pos.split('-');
  return `${t(`settings.banner.pos_${v}`)} · ${t(`settings.banner.pos_${h}`)}`;
}

const inputClass =
  'h-9 w-full rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100';
// Fixed-width selects: without w-full, which would win the cascade over w-40
const narrowClass =
  'h-9 rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100';

useHead({ title: t('settings.banner.title') });
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center gap-4">
      <UiButton variant="ghost" size="icon" @click="router.push('/admin/settings')">
        <Icon name="lucide:arrow-left" class="h-5 w-5 rtl:rotate-180" />
      </UiButton>
      <div class="flex-1">
        <h1 class="text-2xl font-semibold tracking-tight text-gray-900">
          {{ t('settings.banner.title') }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">{{ t('settings.banner.subtitle') }}</p>
      </div>
    </div>

    <!-- Global config -->
    <div class="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div class="grid gap-5 md:grid-cols-4">
        <label class="flex items-center gap-3">
          <button
            type="button"
            role="switch"
            :aria-checked="globals.bannerEnabled"
            class="relative h-6 w-11 shrink-0 rounded-full transition-colors"
            :class="globals.bannerEnabled ? 'bg-primary-600' : 'bg-gray-200'"
            @click="globals.bannerEnabled = !globals.bannerEnabled"
          >
            <span
              class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all"
              :class="globals.bannerEnabled ? 'ltr:left-[22px] rtl:right-[22px]' : 'ltr:left-0.5 rtl:right-0.5'"
            />
          </button>
          <span class="text-sm font-medium text-gray-900">{{ t('settings.banner.enabled') }}</span>
        </label>

        <fieldset>
          <legend class="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {{ t('settings.banner.mode') }}
          </legend>
          <div class="flex gap-2">
            <button
              v-for="mode in ['single', 'slideshow'] as const"
              :key="mode"
              type="button"
              class="rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors"
              :class="globals.bannerMode === mode ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-200 text-gray-600 hover:bg-gray-50'"
              :aria-pressed="globals.bannerMode === mode"
              @click="globals.bannerMode = mode"
            >
              {{ t(`settings.banner.mode_${mode}`) }}
            </button>
          </div>
        </fieldset>

        <div>
          <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500" for="bn-interval">
            {{ t('settings.banner.interval') }}
          </label>
          <div class="flex items-center gap-2">
            <input
              id="bn-interval"
              v-model.number="globals.bannerInterval"
              type="number"
              min="3"
              max="30"
              class="h-9 w-20 rounded-md border border-gray-200 px-3 text-sm font-mono focus:border-primary-500 focus:outline-none"
            >
            <span class="text-sm text-gray-500">s</span>
          </div>
        </div>

        <div>
          <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500" for="bn-opacity">
            {{ t('settings.banner.overlay') }}: {{ globals.bannerOverlayOpacity }}%
          </label>
          <input
            id="bn-opacity"
            v-model.number="globals.bannerOverlayOpacity"
            type="range"
            min="0"
            max="90"
            step="5"
            class="w-full accent-primary-600"
          >
        </div>
      </div>
      <div class="mt-4 flex justify-end border-t border-gray-100 pt-4">
        <UiButton :loading="savingGlobals" @click="saveGlobals">
          {{ t('settings.banner.saveGlobals') }}
        </UiButton>
      </div>
    </div>

    <!-- Live preview -->
    <div>
      <h2 class="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
        {{ t('settings.banner.preview') }}
      </h2>
      <div class="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
        <StoreHeroBanner v-if="preview.slides.length" :banner="preview" />
        <div v-else class="flex h-48 items-center justify-center bg-gray-50 text-sm text-gray-400">
          {{ t('settings.banner.noSlides') }}
        </div>
      </div>
    </div>

    <!-- Slides -->
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-sm font-semibold uppercase tracking-wide text-gray-500">
          {{ t('settings.banner.slides') }} ({{ slides?.length || 0 }})
        </h2>
        <UiButton :loading="adding" @click="newImageInput?.click()">
          <Icon name="lucide:image-plus" class="h-4 w-4 ltr:mr-2 rtl:ml-2" />
          {{ t('settings.banner.addSlide') }}
        </UiButton>
        <input ref="newImageInput" type="file" accept="image/*" class="hidden" @change="addSlide">
      </div>

      <div
        v-for="(slide, index) in slides || []"
        :key="slide.id"
        class="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
        :class="drafts[slide.id]?.active === false ? 'opacity-60' : ''"
      >
        <div class="flex flex-col gap-5 lg:flex-row">
          <!-- Image -->
          <div class="w-full shrink-0 lg:w-56">
            <div class="relative aspect-video overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
              <img v-if="slide.imageUrl" :src="slide.imageUrl" alt="" class="h-full w-full object-cover">
              <div v-else class="flex h-full items-center justify-center text-xs text-gray-400">
                {{ t('settings.banner.textOnly') }}
              </div>
            </div>
            <div class="mt-2 flex items-center gap-1.5">
              <label class="cursor-pointer rounded-md bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-200">
                {{ t('settings.banner.replaceImage') }}
                <input type="file" accept="image/*" class="hidden" @change="(e) => replaceImage(slide.id, e)">
              </label>
              <button
                type="button"
                class="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 disabled:opacity-30"
                :disabled="index === 0"
                :aria-label="t('settings.banner.moveUp')"
                @click="moveSlide(index, -1)"
              >
                <Icon name="lucide:arrow-up" class="h-4 w-4" />
              </button>
              <button
                type="button"
                class="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 disabled:opacity-30"
                :disabled="index === (slides?.length || 1) - 1"
                :aria-label="t('settings.banner.moveDown')"
                @click="moveSlide(index, 1)"
              >
                <Icon name="lucide:arrow-down" class="h-4 w-4" />
              </button>
              <button
                type="button"
                class="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
                :aria-label="t('app.delete')"
                @click="removeSlide(slide.id)"
              >
                <Icon name="lucide:trash-2" class="h-4 w-4" />
              </button>
            </div>
          </div>

          <!-- Fields -->
          <div v-if="drafts[slide.id]" class="grid flex-1 gap-4 sm:grid-cols-2">
            <div class="sm:col-span-2">
              <label class="mb-1 block text-xs font-medium text-gray-500">{{ t('settings.banner.headline') }}</label>
              <input v-model="drafts[slide.id]!.headline" type="text" :class="inputClass" maxlength="120">
            </div>
            <div class="sm:col-span-2">
              <label class="mb-1 block text-xs font-medium text-gray-500">{{ t('settings.banner.subheadline') }}</label>
              <input v-model="drafts[slide.id]!.subheadline" type="text" :class="inputClass" maxlength="200">
            </div>

            <div>
              <label class="mb-1 block text-xs font-medium text-gray-500">{{ t('settings.banner.position') }}</label>
              <div class="flex items-center gap-3">
                <div
                  class="grid w-24 grid-cols-3 gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1.5"
                  role="radiogroup"
                  :aria-label="t('settings.banner.position')"
                >
                  <button
                    v-for="pos in positionGrid"
                    :key="pos"
                    type="button"
                    role="radio"
                    class="flex h-6 items-center justify-center rounded transition-colors"
                    :class="drafts[slide.id]!.textPosition === pos ? 'bg-primary-600' : 'bg-white hover:bg-primary-100'"
                    :aria-checked="drafts[slide.id]!.textPosition === pos"
                    :title="positionLabel(pos)"
                    @click="drafts[slide.id]!.textPosition = pos"
                  >
                    <span
                      class="h-1.5 w-1.5 rounded-full"
                      :class="drafts[slide.id]!.textPosition === pos ? 'bg-white' : 'bg-gray-300'"
                    />
                  </button>
                </div>
                <span class="text-xs text-gray-500">{{ positionLabel(drafts[slide.id]!.textPosition) }}</span>
              </div>
            </div>

            <label class="flex items-end gap-2 pb-1.5">
              <input v-model="drafts[slide.id]!.active" type="checkbox" class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500">
              <span class="text-sm text-gray-700">{{ t('settings.banner.slideActive') }}</span>
            </label>

            <!-- CTA 1 -->
            <div>
              <label class="mb-1 block text-xs font-medium text-gray-500">{{ t('settings.banner.cta1') }}</label>
              <div class="flex gap-2">
                <input v-model="drafts[slide.id]!.cta1Label" type="text" :class="inputClass" :placeholder="t('settings.banner.ctaLabel')" maxlength="40">
                <select v-model="drafts[slide.id]!.cta1Url" :class="[narrowClass, 'w-44 shrink-0']">
                  <option v-for="r in internalRoutes" :key="r.value" :value="r.value">{{ r.label }}</option>
                </select>
              </div>
            </div>

            <!-- CTA 2 -->
            <div>
              <label class="mb-1 block text-xs font-medium text-gray-500">{{ t('settings.banner.cta2') }}</label>
              <div class="space-y-2">
                <div class="flex gap-2">
                  <input v-model="drafts[slide.id]!.cta2Label" type="text" :class="inputClass" :placeholder="t('settings.banner.ctaLabel')" maxlength="40">
                  <select v-model="drafts[slide.id]!.cta2Kind" :class="[narrowClass, 'w-36 shrink-0']">
                    <option value="internal">{{ t('settings.banner.internal') }}</option>
                    <option value="external">{{ t('settings.banner.external') }}</option>
                  </select>
                </div>
                <select
                  v-if="drafts[slide.id]!.cta2Kind === 'internal'"
                  v-model="drafts[slide.id]!.cta2Url"
                  :class="inputClass"
                >
                  <option value="">{{ t('settings.banner.noCta') }}</option>
                  <option v-for="r in internalRoutes" :key="r.value" :value="r.value">{{ r.label }}</option>
                </select>
                <input
                  v-else
                  v-model="drafts[slide.id]!.cta2Url"
                  type="url"
                  :class="inputClass"
                  placeholder="https://…"
                  dir="ltr"
                >
              </div>
            </div>

            <div class="flex justify-end sm:col-span-2">
              <UiButton size="sm" :loading="busy === slide.id" @click="saveSlide(slide.id)">
                {{ t('settings.banner.saveSlide') }}
              </UiButton>
            </div>
          </div>
        </div>
      </div>

      <UiEmptyState
        v-if="!slides?.length"
        :title="t('settings.banner.emptyTitle')"
        :description="t('settings.banner.emptyDescription')"
      />
    </div>

    <!-- Landing sections: partners, testimonials, deals promo -->
    <AdminLandingContentCard />
  </div>
</template>

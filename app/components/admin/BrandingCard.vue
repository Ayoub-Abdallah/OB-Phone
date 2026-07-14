<script setup lang="ts">
/**
 * Branding manager: logo upload (favicon + OpenGraph image are derived
 * client-side with canvas and uploaded together), and the show-name toggle.
 * Saves immediately; independent of the surrounding settings form.
 */
const { t } = useI18n();
const toast = useToast();
const { settings, refresh } = useSettings();

const uploading = ref(false);
const fileInput = ref<HTMLInputElement>();
const faviconInput = ref<HTMLInputElement>();
const uploadingFavicon = ref(false);

const logoUrl = computed(() => settings.value?.logoUrl || '/branding/logo-small.webp');
const faviconUrl = computed(() => settings.value?.faviconUrl || '/branding/favicon-32.png');
const showName = ref(true);
watch(
  () => settings.value?.showSiteName,
  (v) => { if (v !== undefined) showName.value = v; },
  { immediate: true }
);

// Browser tab title + default meta description
const siteTitle = ref('');
const siteDescription = ref('');
watch(
  settings,
  (s) => {
    if (!s) return;
    siteTitle.value = s.siteTitle || '';
    siteDescription.value = s.siteDescription || '';
  },
  { immediate: true }
);

const savingText = ref(false);
async function saveTitleAndDescription() {
  savingText.value = true;
  try {
    await $fetch('/api/settings', {
      method: 'POST',
      body: {
        siteTitle: siteTitle.value.trim() || null,
        siteDescription: siteDescription.value.trim() || null,
      },
    });
    await refresh();
    toast.success(t('settings.branding.textSaved'));
  } catch (e: any) {
    toast.error(e?.data?.message || t('settings.branding.saveFailed'));
  } finally {
    savingText.value = false;
  }
}

/** Manual favicon upload (overrides the one derived from the logo). */
async function onFaviconSelected(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  uploadingFavicon.value = true;
  try {
    // Normalize to a 128px square PNG whatever the source is
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = objectUrl;
    });
    const square = await renderPng(img, 128, 128, null, 0.96);
    URL.revokeObjectURL(objectUrl);

    const form = new FormData();
    form.append('favicon', new File([square], 'favicon.png', { type: 'image/png' }));
    await $fetch('/api/settings/branding', { method: 'POST', body: form });
    await refresh();
    toast.success(t('settings.branding.faviconUploaded'));
  } catch (err: any) {
    toast.error(err?.data?.message || t('settings.branding.uploadFailed'));
  } finally {
    uploadingFavicon.value = false;
    if (faviconInput.value) faviconInput.value.value = '';
  }
}

/** Draw the logo onto a canvas and return a PNG blob. */
function renderPng(
  img: HTMLImageElement,
  width: number,
  height: number,
  background: string | null,
  maxLogoRatio: number
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
  }
  const scale = Math.min(
    (width * maxLogoRatio) / img.naturalWidth,
    (height * maxLogoRatio) / img.naturalHeight
  );
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('canvas'))), 'image/png')
  );
}

async function onLogoSelected(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  uploading.value = true;
  try {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = objectUrl;
    });

    // Derive favicon (square, transparent) and OG image (1200x630, white)
    const [favicon, ogImage] = await Promise.all([
      renderPng(img, 128, 128, null, 0.94),
      renderPng(img, 1200, 630, '#ffffff', 0.62),
    ]);
    URL.revokeObjectURL(objectUrl);

    // The display logo renders at ~36px height: ship a small version
    const displayLogo = await downscaleImage(file, 480);

    const form = new FormData();
    form.append('logo', displayLogo);
    form.append('favicon', new File([favicon], 'favicon.png', { type: 'image/png' }));
    form.append('ogImage', new File([ogImage], 'og-image.png', { type: 'image/png' }));
    await $fetch('/api/settings/branding', { method: 'POST', body: form });
    await refresh();
    toast.success(t('settings.branding.uploaded'));
  } catch (err: any) {
    toast.error(err?.data?.message || t('settings.branding.uploadFailed'));
  } finally {
    uploading.value = false;
    if (fileInput.value) fileInput.value.value = '';
  }
}

async function toggleShowName() {
  showName.value = !showName.value;
  try {
    await $fetch('/api/settings', {
      method: 'POST',
      body: { showSiteName: showName.value },
    });
    await refresh();
  } catch {
    showName.value = !showName.value;
    toast.error(t('settings.branding.saveFailed'));
  }
}
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
    <div class="flex items-center justify-between border-b border-gray-100 px-6 py-4">
      <h2 class="text-base font-semibold text-gray-900">{{ t('settings.branding.title') }}</h2>
      <Icon name="lucide:badge-check" class="h-4 w-4 text-gray-400" />
    </div>
    <div class="space-y-5 p-6">
      <div class="flex flex-wrap items-center gap-5">
        <!-- Logo preview -->
        <div class="flex h-20 w-44 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 p-3">
          <img :src="logoUrl" :alt="t('settings.branding.logoAlt')" class="max-h-full max-w-full object-contain">
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900">{{ t('settings.branding.logo') }}</p>
          <p class="mt-0.5 text-xs leading-relaxed text-gray-500">{{ t('settings.branding.logoHelp') }}</p>
          <UiButton variant="outline" size="sm" class="mt-2.5" :loading="uploading" @click="fileInput?.click()">
            <Icon name="lucide:upload" class="h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5" />
            {{ t('settings.branding.upload') }}
          </UiButton>
          <input
            ref="fileInput"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            class="hidden"
            @change="onLogoSelected"
          >
        </div>
      </div>

      <!-- Favicon -->
      <div class="flex flex-wrap items-center gap-5">
        <div class="flex h-14 w-14 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 p-2">
          <img :src="faviconUrl" :alt="t('settings.branding.faviconAlt')" class="h-8 w-8 object-contain">
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900">{{ t('settings.branding.favicon') }}</p>
          <p class="mt-0.5 text-xs leading-relaxed text-gray-500">{{ t('settings.branding.faviconHelp') }}</p>
          <UiButton variant="outline" size="sm" class="mt-2" :loading="uploadingFavicon" @click="faviconInput?.click()">
            <Icon name="lucide:upload" class="h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5" />
            {{ t('settings.branding.faviconUpload') }}
          </UiButton>
          <input
            ref="faviconInput"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml,image/x-icon"
            class="hidden"
            @change="onFaviconSelected"
          >
        </div>
      </div>

      <!-- Browser title + meta description -->
      <div class="space-y-3 rounded-xl bg-gray-50 px-4 py-4">
        <div>
          <label class="mb-1 block text-sm font-medium text-gray-900" for="br-title">
            {{ t('settings.branding.siteTitle') }}
          </label>
          <input
            id="br-title"
            v-model="siteTitle"
            type="text"
            maxlength="70"
            :placeholder="settings?.businessName || 'OB Phone'"
            class="h-9 w-full rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          >
          <p class="mt-1 text-xs text-gray-500">{{ t('settings.branding.siteTitleHelp') }}</p>
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium text-gray-900" for="br-desc">
            {{ t('settings.branding.siteDescription') }}
          </label>
          <textarea
            id="br-desc"
            v-model="siteDescription"
            rows="2"
            maxlength="180"
            class="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
            :placeholder="t('settings.branding.siteDescriptionPlaceholder')"
          />
          <p class="mt-1 text-xs text-gray-500">{{ t('settings.branding.siteDescriptionHelp') }}</p>
        </div>
        <div class="flex justify-end">
          <UiButton size="sm" :loading="savingText" @click="saveTitleAndDescription">
            {{ t('settings.branding.saveText') }}
          </UiButton>
        </div>
      </div>

      <!-- Show name toggle -->
      <div class="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
        <div>
          <p class="text-sm font-medium text-gray-900">{{ t('settings.branding.showName') }}</p>
          <p class="text-xs text-gray-500">{{ t('settings.branding.showNameHelp') }}</p>
        </div>
        <button
          type="button"
          role="switch"
          :aria-checked="showName"
          class="relative h-6 w-11 shrink-0 rounded-full transition-colors"
          :class="showName ? 'bg-primary-600' : 'bg-gray-200'"
          @click="toggleShowName"
        >
          <span
            class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all"
            :class="showName ? 'ltr:left-[22px] rtl:right-[22px]' : 'ltr:left-0.5 rtl:right-0.5'"
          />
        </button>
      </div>

      <!-- Related managers -->
      <div class="grid gap-3 sm:grid-cols-2">
        <NuxtLink
          to="/admin/settings/banner"
          class="flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3 transition-colors hover:border-primary-200 hover:bg-primary-50/40"
        >
          <Icon name="lucide:image" class="h-5 w-5 text-primary-600" />
          <div>
            <p class="text-sm font-medium text-gray-900">{{ t('settings.branding.bannerLink') }}</p>
            <p class="text-xs text-gray-500">{{ t('settings.branding.bannerLinkHelp') }}</p>
          </div>
        </NuxtLink>
        <NuxtLink
          to="/admin/settings/storage"
          class="flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3 transition-colors hover:border-primary-200 hover:bg-primary-50/40"
        >
          <Icon name="lucide:cloud" class="h-5 w-5 text-primary-600" />
          <div>
            <p class="text-sm font-medium text-gray-900">{{ t('settings.branding.storageLink') }}</p>
            <p class="text-xs text-gray-500">{{ t('settings.branding.storageLinkHelp') }}</p>
          </div>
        </NuxtLink>
        <NuxtLink
          to="/admin/settings/database"
          class="flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3 transition-colors hover:border-primary-200 hover:bg-primary-50/40 sm:col-span-2"
        >
          <Icon name="lucide:database" class="h-5 w-5 text-primary-600" />
          <div>
            <p class="text-sm font-medium text-gray-900">{{ t('settings.branding.databaseLink') }}</p>
            <p class="text-xs text-gray-500">{{ t('settings.branding.databaseLinkHelp') }}</p>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

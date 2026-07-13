<script setup lang="ts">
const { settings } = useSettings();
const { locale, setLocale } = useI18n();
const route = useRoute();

// Resolve branding data inside the root Suspense so layout shells (header,
// footer, sidebar) render logo/name server-side. Without this the layout
// renders before these fetches settle and hydration keeps stale img[src].
await Promise.all([
  useAsyncData('settings', () => $fetch('/api/settings')),
  useFetch('/api/shop/config', { key: 'shop-config' }),
  useFetch('/api/shop/categories', { key: 'shop-categories' }),
]);

// Admin pages use the sidebar shell; everything else gets the storefront
// layout. Pages can still opt out with definePageMeta({ layout: false }).
const layoutName = computed(() => {
  if (route.meta.layout === false) return false;
  if (route.meta.layout) return route.meta.layout as string;
  return route.path === '/admin' || route.path.startsWith('/admin/')
    ? 'admin'
    : 'default';
});

useHead({
  titleTemplate: (titleChunk) => {
    // Browser tab title: the configurable site title, falling back to the
    // business name (Settings → Branding)
    const base = settings.value?.siteTitle || settings.value?.businessName || 'OpenStock';
    return titleChunk ? `${titleChunk} - ${base}` : base;
  },
  htmlAttrs: {
    dir: () => (locale.value === 'ar' ? 'rtl' : 'ltr'),
    lang: () => locale.value,
  },
  // Favicon: uploaded brand favicon, or the static file as a fallback
  link: computed(() => [
    {
      rel: 'icon',
      type: settings.value?.faviconUrl ? 'image/png' : 'image/x-icon',
      href: settings.value?.faviconUrl || '/branding/favicon.ico',
      key: 'favicon',
    },
  ]),
});

// Default OpenGraph image from branding (product pages override with photos)
useSeoMeta({
  ogImage: () => settings.value?.ogImageUrl || undefined,
  ogSiteName: () => settings.value?.businessName || undefined,
});

// Watch for language changes from settings (e.g., when user changes settings)
// Direction is handled reactively by useHead in direction plugin
watch(() => settings.value?.language, (newLang, oldLang) => {
  if (newLang && oldLang && newLang !== oldLang) {
    setLocale(newLang);
  }
});
</script>

<template>
  <div class="min-h-screen bg-background">
    <NuxtRouteAnnouncer />
    <NuxtLayout :name="layoutName">
      <NuxtPage />
    </NuxtLayout>
    <!-- Toast notification system -->
    <UiToastContainer />
  </div>
</template>

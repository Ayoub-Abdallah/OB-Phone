<script setup lang="ts">
const { t, locale, setLocale } = useI18n();
const loading = ref(false);
const seedLoading = ref(false);
const clearLoading = ref(false);
const { settings: fetchedSettings, updateSettings } = useSettings();
const { isAdmin } = useAuth();

const isDev = import.meta.dev;

// ── Danger Zone / Reset state ─────────────────────────────────────────────
const resetModal = ref<{
  open: boolean;
  target: 'sales' | 'orders' | 'all' | null;
  loading: boolean;
}>({
  open: false,
  target: null,
  loading: false,
});

const toast = useToast();

const RESET_CONFIG = {
  sales: {
    title: 'Reset All Sales',
    description:
      'This will permanently delete every sale record in the system — confirmed, draft, and cancelled — along with all associated payments, sale returns, and sale items. Stock levels will be recalculated from remaining inventory movements.',
    phrase: 'reset sales',
  },
  orders: {
    title: 'Reset All Web Orders',
    description:
      'This will permanently delete every web order placed through the storefront, including all order items. Note: any sales that were converted from orders will remain.',
    phrase: 'reset orders',
  },
  all: {
    title: 'Reset Entire Application',
    description:
      'This is the most destructive reset available. It will delete ALL sales, ALL web orders, and recalculate all inventory levels. Products, categories, suppliers, and user accounts are preserved. This cannot be undone.',
    phrase: 'reset everything',
  },
} as const;

function openResetModal(target: 'sales' | 'orders' | 'all') {
  resetModal.value = { open: true, target, loading: false };
}

function closeResetModal() {
  resetModal.value = { open: false, target: null, loading: false };
}

async function executeReset() {
  if (!resetModal.value.target) return;
  resetModal.value.loading = true;
  try {
    const result = await $fetch('/api/admin/reset', {
      method: 'POST',
      body: { target: resetModal.value.target },
    });
    toast.success(
      'Reset completed',
      (result as any).message || 'Data has been reset successfully'
    );
    closeResetModal();
  } catch (e: any) {
    toast.error(
      'Reset failed',
      e?.data?.message || e?.message || 'An unexpected error occurred'
    );
    resetModal.value.loading = false;
  }
}

const settings = ref<{
  businessName: string;
  currency: 'DZD' | 'EUR' | 'USD' | 'GBP';
  defaultMargin: number;
  language: 'fr' | 'en' | 'ar';
  theme: 'default' | 'dark-grey' | 'professional-blue' | 'elegant-purple' | 'soft-green';
  invoiceTemplate: string | null;
  siteUrl: string;
  phoneCountryCode: string;
  storePhone: string;
  storeAddress: string;
  mapLat: number | null;
  mapLng: number | null;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  stockAlerts: {
    lowStock: boolean;
    outOfStock: boolean;
    emailDaily: boolean;
  };
} | null>(null);

watch(
  fetchedSettings,
  (newVal) => {
    if (newVal) {
      settings.value = JSON.parse(JSON.stringify(newVal));
    }
  },
  { immediate: true }
);

// Sync language setting with i18n locale and auto-save to database
watch(() => settings.value?.language, async (newLang, oldLang) => {
  if (newLang && newLang !== locale.value) {
    setLocale(newLang);
    // Set cookie for persistence (direction is handled by useHead in plugin/layout)
    if (import.meta.client) {
      document.cookie = `i18n_redirected=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
    }
  }
  // Auto-save language to database when changed (not on initial load)
  if (newLang && oldLang && newLang !== oldLang) {
    try {
      await $fetch('/api/settings', {
        method: 'POST',
        body: { language: newLang },
      });
    } catch (e) {
      console.error('Failed to save language setting:', e);
    }
  }
});

async function seedDatabase() {
  if (!isDev) return;

  seedLoading.value = true;
  try {
    const result = await $fetch('/api/__seed', { method: 'POST' });
    toast.success(
      t('settings.databaseSeeded'),
      t('settings.seedSuccess', { products: result.counts.products, categories: result.counts.categories, suppliers: result.counts.suppliers })
    );
  } catch (error: any) {
    toast.error(t('settings.seedFailed'), error.message || t('errors.generic'));
  } finally {
    seedLoading.value = false;
  }
}

async function clearDatabase() {
  if (!isDev) return;

  clearLoading.value = true;
  try {
    await $fetch('/api/__clear', { method: 'POST' });
    toast.success(
      t('settings.databaseCleared'),
      t('settings.clearSuccess')
    );
  } catch (error: any) {
    toast.error(t('settings.clearFailed'), error.message || t('errors.generic'));
  } finally {
    clearLoading.value = false;
  }
}

async function saveSettings() {
  if (!settings.value) return;

  loading.value = true;
  const success = await updateSettings(settings.value);
  loading.value = false;

  if (success) {
    toast.success(t('settings.configSaved'), t('settings.configSavedDesc'));
  } else {
    toast.error(t('errors.generic'), t('settings.saveFailed'));
  }
}

const ui = {
  card: 'bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden',
  cardHeader:
    'px-4 py-3 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between',
  cardTitle: 'text-xs font-bold text-gray-700 uppercase tracking-wider',
  cardBody: 'p-5',
  label:
    'block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5',
  input:
    'block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900 sm:text-sm h-9 placeholder:text-gray-300 transition-shadow',
  inputSelect:
    'block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900 sm:text-sm h-9 bg-white',
  switchBase:
    'relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2',
  switchActive: 'bg-gray-900',
  switchInactive: 'bg-gray-200',
  switchKnob:
    'pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
  switchKnobActive: 'translate-x-4',
  switchKnobInactive: 'translate-x-0',
};
</script>

<template>
  <div class="space-y-6 max-w-5xl mx-auto">
    <div class="flex items-end justify-between border-b border-gray-200 pb-4">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight text-gray-900">
          {{ t('settings.title') }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">
          {{ t('settings.subtitle') }}
        </p>
      </div>
      <button
        @click="saveSettings"
        :disabled="loading"
        class="inline-flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        <Icon
          v-if="loading"
          name="lucide:loader-2"
          class="h-4 w-4 animate-spin"
        />
        <Icon v-else name="lucide:save" class="h-4 w-4" />
        {{ t('settings.saveChanges') }}
      </button>
    </div>

    <div class="grid gap-6 lg:grid-cols-12">
      <div v-if="settings" class="lg:col-span-8 space-y-6">
        <!-- Branding: logo, site name visibility, banner & storage managers -->
        <AdminBrandingCard />

        <!-- General Configuration -->
        <div :class="ui.card">
          <div :class="ui.cardHeader">
            <h2 :class="ui.cardTitle">{{ t('settings.generalConfig') }}</h2>
            <Icon name="lucide:settings-2" class="h-4 w-4 text-gray-400" />
          </div>
          <div :class="ui.cardBody">
            <div class="grid gap-5 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <label :class="ui.label">{{ t('settings.workspaceName') }}</label>
                <input
                  v-model="settings.businessName"
                  type="text"
                  :class="ui.input"
                  :placeholder="t('settings.workspaceNamePlaceholder')"
                />
              </div>

              <div>
                <label :class="ui.label">{{ t('settings.currency') }}</label>
                <select v-model="settings.currency" :class="ui.inputSelect">
                  <option value="DZD">{{ t('settings.currencyDZD') }}</option>
                  <option value="EUR">{{ t('settings.currencyEUR') }}</option>
                  <option value="USD">{{ t('settings.currencyUSD') }}</option>
                  <option value="GBP">{{ t('settings.currencyGBP') }}</option>
                </select>
              </div>

              <div>
                <label :class="ui.label">{{ t('settings.defaultMargin') }}</label>
                <div class="relative rounded-md shadow-sm">
                  <input
                    v-model="settings.defaultMargin"
                    type="number"
                    :class="[ui.input, 'pr-8 font-mono']"
                  />
                  <div
                    class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3"
                  >
                    <span class="text-gray-500 sm:text-sm">%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Storefront -->
        <div :class="ui.card">
          <div :class="ui.cardHeader">
            <h2 :class="ui.cardTitle">{{ t('settings.storefront.title') }}</h2>
            <Icon name="lucide:store" class="h-4 w-4 text-gray-400" />
          </div>
          <div :class="ui.cardBody">
            <div class="grid gap-5 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <label :class="ui.label">{{ t('settings.storefront.siteUrl') }}</label>
                <input
                  v-model="settings.siteUrl"
                  type="url"
                  :class="ui.input"
                  placeholder="https://shop.example.com"
                  dir="ltr"
                />
                <p class="mt-1 text-xs text-gray-400">{{ t('settings.storefront.siteUrlHelp') }}</p>
              </div>

              <div>
                <label :class="ui.label">{{ t('settings.storefront.countryCode') }}</label>
                <input
                  v-model="settings.phoneCountryCode"
                  type="text"
                  :class="[ui.input, 'font-mono']"
                  placeholder="+213"
                  dir="ltr"
                />
                <p class="mt-1 text-xs text-gray-400">{{ t('settings.storefront.countryCodeHelp') }}</p>
              </div>

              <div>
                <label :class="ui.label">{{ t('settings.storefront.storePhone') }}</label>
                <input
                  v-model="settings.storePhone"
                  type="tel"
                  :class="ui.input"
                  placeholder="0555 12 34 56"
                  dir="ltr"
                />
                <p class="mt-1 text-xs text-gray-400">{{ t('settings.storefront.storePhoneHelp') }}</p>
              </div>

              <div class="sm:col-span-2">
                <label :class="ui.label">{{ t('settings.storefront.storeAddress') }}</label>
                <input
                  v-model="settings.storeAddress"
                  type="text"
                  :class="ui.input"
                  :placeholder="t('settings.storefront.storeAddressPlaceholder')"
                />
              </div>

              <!-- Visual location picker: click/drag the pin, expand, or search -->
              <div class="sm:col-span-2">
                <label :class="ui.label">{{ t('settings.storefront.mapPin') }}</label>
                <p class="mb-2 text-xs text-gray-400">{{ t('settings.storefront.mapHelp') }}</p>
                <AdminLocationField
                  v-model:lat="settings.mapLat"
                  v-model:lng="settings.mapLng"
                />
              </div>

              <div>
                <label :class="ui.label">Facebook</label>
                <input
                  v-model="settings.facebookUrl"
                  type="url"
                  :class="ui.input"
                  placeholder="https://facebook.com/…"
                  dir="ltr"
                />
              </div>
              <div>
                <label :class="ui.label">Instagram</label>
                <input
                  v-model="settings.instagramUrl"
                  type="url"
                  :class="ui.input"
                  placeholder="https://instagram.com/…"
                  dir="ltr"
                />
              </div>
              <div class="sm:col-span-2">
                <label :class="ui.label">TikTok</label>
                <input
                  v-model="settings.tiktokUrl"
                  type="url"
                  :class="ui.input"
                  placeholder="https://tiktok.com/@…"
                  dir="ltr"
                />
                <p class="mt-1 text-xs text-gray-400">{{ t('settings.storefront.socialHelp') }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Language & Appearance -->
        <div :class="ui.card">
          <div :class="ui.cardHeader">
            <h2 :class="ui.cardTitle">{{ t('settings.languageAppearance') }}</h2>
            <Icon name="lucide:palette" class="h-4 w-4 text-gray-400" />
          </div>
          <div :class="ui.cardBody">
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label :class="ui.label">{{ t('settings.language') }}</label>
                <select v-model="settings.language" :class="ui.inputSelect">
                  <option value="fr">{{ t('settings.languageFR') }}</option>
                  <option value="en">{{ t('settings.languageEN') }}</option>
                  <option value="ar">{{ t('settings.languageAR') }}</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="grid gap-4 sm:grid-cols-3">
          <NuxtLink
            to="/admin/taxes"
            class="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-gray-200 bg-white p-4 hover:border-gray-300 hover:shadow-md transition-all"
          >
            <div class="flex items-center justify-between mb-3">
              <div
                class="flex h-8 w-8 items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-colors"
              >
                <Icon
                  name="lucide:percent"
                  class="h-4 w-4 text-gray-500 group-hover:text-gray-900"
                />
              </div>
              <Icon
                name="lucide:arrow-right"
                class="h-4 w-4 text-gray-300 group-hover:text-gray-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
              />
            </div>
            <div>
              <h3 class="font-semibold text-gray-900">{{ t('nav.taxes') }}</h3>
              <p class="text-xs text-gray-500 mt-1">
                {{ t('settings.manageTaxes') }}
              </p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/admin/categories"
            class="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-gray-200 bg-white p-4 hover:border-gray-300 hover:shadow-md transition-all"
          >
            <div class="flex items-center justify-between mb-3">
              <div
                class="flex h-8 w-8 items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-colors"
              >
                <Icon
                  name="lucide:folder-tree"
                  class="h-4 w-4 text-gray-500 group-hover:text-gray-900"
                />
              </div>
              <Icon
                name="lucide:arrow-right"
                class="h-4 w-4 text-gray-300 group-hover:text-gray-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
              />
            </div>
            <div>
              <h3 class="font-semibold text-gray-900">{{ t('nav.categories') }}</h3>
              <p class="text-xs text-gray-500 mt-1">{{ t('settings.organizeInventory') }}</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/admin/suppliers"
            class="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-gray-200 bg-white p-4 hover:border-gray-300 hover:shadow-md transition-all"
          >
            <div class="flex items-center justify-between mb-3">
              <div
                class="flex h-8 w-8 items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-colors"
              >
                <Icon
                  name="lucide:truck"
                  class="h-4 w-4 text-gray-500 group-hover:text-gray-900"
                />
              </div>
              <Icon
                name="lucide:arrow-right"
                class="h-4 w-4 text-gray-300 group-hover:text-gray-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
              />
            </div>
            <div>
              <h3 class="font-semibold text-gray-900">{{ t('nav.suppliers') }}</h3>
              <p class="text-xs text-gray-500 mt-1">{{ t('settings.manageVendors') }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>

      <div class="lg:col-span-4 space-y-6">
        <div v-if="settings" :class="ui.card">
          <div :class="ui.cardHeader">
            <h2 :class="ui.cardTitle">{{ t('settings.notifications') }}</h2>
            <Icon name="lucide:bell" class="h-4 w-4 text-gray-400" />
          </div>

          <div class="divide-y divide-gray-100">
            <div class="flex items-center justify-between p-4">
              <div class="flex-1 pr-4">
                <p class="text-sm font-medium text-gray-900">{{ t('settings.lowStockAlert') }}</p>
                <p class="text-xs text-gray-500 mt-0.5">
                  {{ t('settings.lowStockAlertDesc') }}
                </p>
              </div>
              <button
                type="button"
                class="group"
                @click="
                  settings.stockAlerts.lowStock = !settings.stockAlerts.lowStock
                "
              >
                <span
                  :class="[
                    settings.stockAlerts.lowStock
                      ? ui.switchActive
                      : ui.switchInactive,
                    ui.switchBase,
                  ]"
                >
                  <span
                    :class="[
                      settings.stockAlerts.lowStock
                        ? ui.switchKnobActive
                        : ui.switchKnobInactive,
                      ui.switchKnob,
                    ]"
                  />
                </span>
              </button>
            </div>

            <div class="flex items-center justify-between p-4">
              <div class="flex-1 pr-4">
                <p class="text-sm font-medium text-gray-900">{{ t('settings.outOfStock') }}</p>
                <p class="text-xs text-gray-500 mt-0.5">
                  {{ t('settings.outOfStockDesc') }}
                </p>
              </div>
              <button
                type="button"
                class="group"
                @click="
                  settings.stockAlerts.outOfStock =
                    !settings.stockAlerts.outOfStock
                "
              >
                <span
                  :class="[
                    settings.stockAlerts.outOfStock
                      ? ui.switchActive
                      : ui.switchInactive,
                    ui.switchBase,
                  ]"
                >
                  <span
                    :class="[
                      settings.stockAlerts.outOfStock
                        ? ui.switchKnobActive
                        : ui.switchKnobInactive,
                      ui.switchKnob,
                    ]"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Developer Tools (dev only) -->
        <div
          v-if="isDev"
          :class="ui.card"
          class="border-amber-200 bg-amber-50/30"
        >
          <div :class="ui.cardHeader" class="bg-amber-50 border-amber-100">
            <h2 :class="ui.cardTitle" class="text-amber-700">
              {{ t('settings.developerTools') }}
            </h2>
            <Icon name="lucide:code-2" class="h-4 w-4 text-amber-500" />
          </div>
          <div class="p-4 space-y-4">
            <div class="flex items-start gap-3">
              <div class="flex-shrink-0 mt-0.5">
                <div
                  class="flex h-8 w-8 items-center justify-center rounded-md bg-amber-100 border border-amber-200"
                >
                  <Icon name="lucide:database" class="h-4 w-4 text-amber-600" />
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900">{{ t('settings.seedDatabase') }}</p>
                <p class="text-xs text-gray-500 mt-0.5">
                  {{ t('settings.seedDatabaseDesc') }}
                </p>
              </div>
            </div>
            <button
              @click="seedDatabase"
              :disabled="seedLoading || clearLoading"
              class="w-full inline-flex items-center justify-center gap-2 rounded-md bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Icon
                v-if="seedLoading"
                name="lucide:loader-2"
                class="h-4 w-4 animate-spin"
              />
              <Icon v-else name="lucide:sparkles" class="h-4 w-4" />
              {{ seedLoading ? t('settings.seeding') : t('settings.seedSampleData') }}
            </button>

            <div class="border-t border-amber-200 pt-4 mt-4">
              <div class="flex items-start gap-3 mb-3">
                <div class="flex-shrink-0 mt-0.5">
                  <div
                    class="flex h-8 w-8 items-center justify-center rounded-md bg-red-100 border border-red-200"
                  >
                    <Icon name="lucide:trash-2" class="h-4 w-4 text-red-600" />
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900">
                    {{ t('settings.clearDatabase') }}
                  </p>
                  <p class="text-xs text-gray-500 mt-0.5">
                    {{ t('settings.clearDatabaseDesc') }}
                  </p>
                </div>
              </div>
              <button
                @click="clearDatabase"
                :disabled="clearLoading || seedLoading"
                class="w-full inline-flex items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Icon
                  v-if="clearLoading"
                  name="lucide:loader-2"
                  class="h-4 w-4 animate-spin"
                />
                <Icon v-else name="lucide:trash-2" class="h-4 w-4" />
                {{ clearLoading ? t('settings.clearing') : t('settings.clearAllData') }}
              </button>
            </div>

            <p class="text-xs text-amber-600 text-center">
              <Icon
                name="lucide:alert-triangle"
                class="h-3 w-3 inline-block mr-1"
              />
              {{ t('settings.actionsCannotBeUndone') }}
            </p>
          </div>
        </div>

        <!-- ── Danger Zone (admin only, always visible) ──────────────────── -->
        <div
          v-if="isAdmin"
          class="overflow-hidden rounded-lg border-2 border-red-200 bg-white shadow-sm"
        >
          <!-- Header -->
          <div class="flex items-center justify-between border-b border-red-100 bg-gradient-to-r from-red-50 to-orange-50 px-4 py-3">
            <div class="flex items-center gap-2">
              <div class="flex h-6 w-6 items-center justify-center rounded-md bg-red-100">
                <Icon name="lucide:shield-alert" class="h-3.5 w-3.5 text-red-600" />
              </div>
              <h2 class="text-xs font-bold uppercase tracking-wider text-red-700">Danger Zone</h2>
            </div>
            <span class="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-red-600">
              Admin Only
            </span>
          </div>

          <!-- Warning banner -->
          <div class="border-b border-red-100 bg-red-50/60 px-4 py-2.5">
            <p class="text-xs text-red-600 leading-relaxed">
              <Icon name="lucide:triangle-alert" class="inline-block h-3 w-3 mr-1 mb-0.5" />
              These actions are <strong>irreversible</strong>. Each operation requires typing a confirmation phrase.
            </p>
          </div>

          <!-- Reset actions -->
          <div class="divide-y divide-red-50 p-1">

            <!-- Reset Sales -->
            <div class="flex items-center justify-between gap-3 px-3 py-3.5">
              <div class="flex items-center gap-3 min-w-0">
                <div class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-orange-100">
                  <Icon name="lucide:receipt" class="h-4 w-4 text-orange-600" />
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-semibold text-gray-900">Reset Sales</p>
                  <p class="text-xs text-gray-500 mt-0.5 truncate">Delete all sales &amp; recalculate stock</p>
                </div>
              </div>
              <button
                type="button"
                class="flex-shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 hover:border-red-300 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1"
                @click="openResetModal('sales')"
              >
                <Icon name="lucide:trash-2" class="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <!-- Reset Orders -->
            <div class="flex items-center justify-between gap-3 px-3 py-3.5">
              <div class="flex items-center gap-3 min-w-0">
                <div class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100">
                  <Icon name="lucide:shopping-cart" class="h-4 w-4 text-blue-600" />
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-semibold text-gray-900">Reset Web Orders</p>
                  <p class="text-xs text-gray-500 mt-0.5 truncate">Delete all storefront orders</p>
                </div>
              </div>
              <button
                type="button"
                class="flex-shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 hover:border-red-300 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1"
                @click="openResetModal('orders')"
              >
                <Icon name="lucide:trash-2" class="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <!-- Reset Everything -->
            <div class="flex items-center justify-between gap-3 rounded-b-lg bg-red-50/60 px-3 py-3.5">
              <div class="flex items-center gap-3 min-w-0">
                <div class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-red-200">
                  <Icon name="lucide:bomb" class="h-4 w-4 text-red-700" />
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-bold text-red-800">Reset Entire App</p>
                  <p class="text-xs text-red-500 mt-0.5 truncate">Delete all sales &amp; orders</p>
                </div>
              </div>
              <button
                type="button"
                class="flex-shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1 shadow-sm"
                @click="openResetModal('all')"
              >
                <Icon name="lucide:bomb" class="h-3.5 w-3.5" />
                Full Reset
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  </div>

  <!-- ── Danger Zone Confirmation Modals ────────────────────────────────── -->
  <AdminDangerConfirmModal
    v-if="resetModal.target"
    :open="resetModal.open"
    :title="RESET_CONFIG[resetModal.target].title"
    :description="RESET_CONFIG[resetModal.target].description"
    :phrase="RESET_CONFIG[resetModal.target].phrase"
    :loading="resetModal.loading"
    @confirm="executeReset"
    @close="closeResetModal"
  />
</template>
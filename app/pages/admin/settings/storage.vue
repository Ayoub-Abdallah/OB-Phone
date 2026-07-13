<script setup lang="ts">
definePageMeta({ layout: 'admin' });

const { t } = useI18n();
const toast = useToast();
const router = useRouter();

interface AdminSettings {
  r2AccountId: string | null;
  r2AccessKeyId: string | null;
  r2Bucket: string | null;
  r2Endpoint: string | null;
  r2PublicUrl: string | null;
  r2HasSecret: boolean;
}

const { data: raw, refresh } = await useFetch<AdminSettings>('/api/settings', {
  key: 'settings-storage',
});

const form = reactive({
  accountId: raw.value?.r2AccountId || '',
  accessKeyId: raw.value?.r2AccessKeyId || '',
  secretAccessKey: '', // write-only; blank keeps the stored secret
  bucket: raw.value?.r2Bucket || 'aquamon',
  endpoint:
    raw.value?.r2Endpoint ||
    'https://b96c95269f419c7213e597e92db33af5.r2.cloudflarestorage.com/aquamon',
  publicUrl: raw.value?.r2PublicUrl || '',
});

const hasSecret = computed(() => raw.value?.r2HasSecret || false);
const activeDriver = computed(() =>
  raw.value?.r2AccessKeyId && raw.value?.r2Bucket && hasSecret.value ? 's3' : 'blob'
);

const showSecret = ref(false);
const saving = ref(false);
const testing = ref(false);
const testResult = ref<{ success: boolean; step?: string; error?: string } | null>(null);

async function save() {
  saving.value = true;
  try {
    await $fetch('/api/settings/storage', {
      method: 'PUT',
      body: {
        accountId: form.accountId,
        accessKeyId: form.accessKeyId,
        secretAccessKey: form.secretAccessKey || undefined,
        bucket: form.bucket,
        endpoint: form.endpoint,
        publicUrl: form.publicUrl,
      },
    });
    form.secretAccessKey = '';
    await refresh();
    toast.success(t('settings.storage.saved'));
  } catch (e: any) {
    toast.error(e?.data?.message || t('settings.storage.saveFailed'));
  } finally {
    saving.value = false;
  }
}

async function clearCredentials() {
  saving.value = true;
  try {
    await $fetch('/api/settings/storage', {
      method: 'PUT',
      body: { accountId: '', accessKeyId: '', secretAccessKey: null, bucket: '', endpoint: '', publicUrl: form.publicUrl },
    });
    form.accountId = '';
    form.accessKeyId = '';
    form.secretAccessKey = '';
    form.bucket = '';
    form.endpoint = '';
    await refresh();
    toast.success(t('settings.storage.cleared'));
  } finally {
    saving.value = false;
  }
}

async function testConnection() {
  testing.value = true;
  testResult.value = null;
  try {
    testResult.value = await $fetch('/api/settings/storage/test', {
      method: 'POST',
      body: {
        accountId: form.accountId,
        accessKeyId: form.accessKeyId,
        secretAccessKey: form.secretAccessKey || undefined,
        bucket: form.bucket,
        endpoint: form.endpoint,
      },
    });
  } catch (e: any) {
    testResult.value = { success: false, error: e?.data?.message || String(e) };
  } finally {
    testing.value = false;
  }
}

useHead({ title: t('settings.storage.title') });

const inputClass =
  'h-10 w-full rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100';
</script>

<template>
  <div class="mx-auto max-w-3xl space-y-6">
    <!-- Header -->
    <div class="flex items-center gap-4">
      <UiButton variant="ghost" size="icon" @click="router.push('/admin/settings')">
        <Icon name="lucide:arrow-left" class="h-5 w-5 rtl:rotate-180" />
      </UiButton>
      <div class="flex-1">
        <h1 class="text-2xl font-semibold tracking-tight text-gray-900">
          {{ t('settings.storage.title') }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">{{ t('settings.storage.subtitle') }}</p>
      </div>
      <span
        class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
        :class="activeDriver === 's3' ? 'bg-success-muted text-success' : 'bg-gray-100 text-gray-600'"
      >
        <span class="h-1.5 w-1.5 rounded-full" :class="activeDriver === 's3' ? 'bg-success' : 'bg-gray-400'" />
        {{ activeDriver === 's3' ? t('settings.storage.driverS3') : t('settings.storage.driverLocal') }}
      </span>
    </div>

    <form class="space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm" @submit.prevent="save">
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-account">
            {{ t('settings.storage.accountId') }}
          </label>
          <input id="st-account" v-model="form.accountId" type="text" :class="inputClass" dir="ltr" autocomplete="off">
        </div>
        <div>
          <label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-bucket">
            {{ t('settings.storage.bucket') }}
          </label>
          <input id="st-bucket" v-model="form.bucket" type="text" :class="inputClass" dir="ltr" autocomplete="off" placeholder="aquamon">
          <p class="mt-1 text-xs text-gray-400">{{ t('settings.storage.locationHint') }}: WEUR</p>
        </div>
        <div>
          <label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-key">
            {{ t('settings.storage.accessKeyId') }}
          </label>
          <input id="st-key" v-model="form.accessKeyId" type="text" :class="[inputClass, 'font-mono']" dir="ltr" autocomplete="off">
        </div>
        <div>
          <label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-secret">
            {{ t('settings.storage.secret') }}
          </label>
          <div class="relative">
            <input
              id="st-secret"
              v-model="form.secretAccessKey"
              :type="showSecret ? 'text' : 'password'"
              :class="[inputClass, 'font-mono ltr:pr-10 rtl:pl-10']"
              dir="ltr"
              autocomplete="new-password"
              :placeholder="hasSecret ? t('settings.storage.secretSaved') : t('settings.storage.secretPlaceholder')"
            >
            <button
              type="button"
              class="absolute top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-600 ltr:right-2 rtl:left-2"
              :aria-label="showSecret ? t('settings.storage.hideSecret') : t('settings.storage.showSecret')"
              @click="showSecret = !showSecret"
            >
              <Icon :name="showSecret ? 'lucide:eye-off' : 'lucide:eye'" class="h-4 w-4" />
            </button>
          </div>
          <p class="mt-1 text-xs text-gray-400">{{ t('settings.storage.secretHelp') }}</p>
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-endpoint">
            {{ t('settings.storage.endpoint') }}
          </label>
          <input id="st-endpoint" v-model="form.endpoint" type="url" :class="[inputClass, 'font-mono text-xs']" dir="ltr" autocomplete="off">
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-public">
            {{ t('settings.storage.publicUrl') }}
          </label>
          <input
            id="st-public" v-model="form.publicUrl" type="url" :class="[inputClass, 'font-mono text-xs']"
            dir="ltr" autocomplete="off" placeholder="https://media.example.com"
          >
          <p class="mt-1 text-xs text-gray-400">{{ t('settings.storage.publicUrlHelp') }}</p>
        </div>
      </div>

      <!-- Test result -->
      <div
        v-if="testResult"
        class="flex items-start gap-2 rounded-lg px-4 py-3 text-sm"
        :class="testResult.success ? 'bg-success-muted text-success' : 'bg-destructive-muted text-destructive'"
        role="status"
      >
        <Icon :name="testResult.success ? 'lucide:check-circle' : 'lucide:x-circle'" class="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p class="font-semibold">
            {{ testResult.success ? t('settings.storage.testOk') : t('settings.storage.testFailed') }}
          </p>
          <p v-if="!testResult.success" class="mt-0.5 font-mono text-xs">
            <template v-if="testResult.step">[{{ testResult.step }}]</template>
            {{ testResult.error }}
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
        <UiButton type="button" variant="ghost" :disabled="saving" @click="clearCredentials">
          {{ t('settings.storage.clear') }}
        </UiButton>
        <div class="flex gap-2">
          <UiButton type="button" variant="outline" :loading="testing" @click="testConnection">
            <Icon name="lucide:plug-zap" class="h-4 w-4 ltr:mr-1.5 rtl:ml-1.5" />
            {{ t('settings.storage.test') }}
          </UiButton>
          <UiButton type="submit" :loading="saving">{{ t('settings.storage.save') }}</UiButton>
        </div>
      </div>
    </form>

    <p class="text-xs leading-relaxed text-gray-400">
      {{ t('settings.storage.fallbackNote') }}
    </p>
  </div>
</template>

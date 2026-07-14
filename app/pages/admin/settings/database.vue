<script setup lang="ts">
definePageMeta({ layout: 'admin' });

const { t } = useI18n();
const toast = useToast();
const router = useRouter();

interface DbStatus {
  driver: 'http' | 'binding';
  accountId: string | null;
  databaseId: string | null;
  hasToken: boolean;
  reachable: boolean;
  error: string | null;
  tables: number | null;
  products: number | null;
}

const { data: status, refresh, pending } = await useFetch<DbStatus>(
  '/api/settings/database',
  { key: 'db-status' }
);

const form = reactive({
  accountId: '',
  databaseId: '47c2b309-02a9-4350-a269-90c166a0323d',
  apiToken: '',
});
watch(
  status,
  (s) => {
    if (!s) return;
    form.accountId = s.accountId || form.accountId;
    form.databaseId = s.databaseId || form.databaseId;
  },
  { immediate: true }
);

const showToken = ref(false);
const testing = ref(false);
const testResult = ref<{
  success: boolean;
  step?: string;
  error?: string;
  tables?: number;
  products?: number | null;
  empty?: boolean;
} | null>(null);

async function testConnection() {
  testing.value = true;
  testResult.value = null;
  try {
    testResult.value = await $fetch('/api/settings/database/test', {
      method: 'POST',
      body: { ...form },
    });
  } catch (e: any) {
    testResult.value = { success: false, error: e?.data?.message || String(e) };
  } finally {
    testing.value = false;
  }
}

// Environment block the admin copies into their host (Vercel) or .env
const envBlock = computed(
  () =>
    `CLOUDFLARE_ACCOUNT_ID=${form.accountId || '<your-account-id>'}
CLOUDFLARE_D1_DATABASE_ID=${form.databaseId || '<your-database-id>'}
CLOUDFLARE_API_TOKEN=${form.apiToken ? '<the-token-you-just-tested>' : '<your-api-token>'}`
);

const copied = ref(false);
async function copyEnv() {
  try {
    await navigator.clipboard.writeText(envBlock.value);
    copied.value = true;
    toast.success(t('settings.database.copied'));
    setTimeout(() => (copied.value = false), 2000);
  } catch {
    toast.error(t('settings.database.copyFailed'));
  }
}

useHead({ title: t('settings.database.title') });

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
          {{ t('settings.database.title') }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">{{ t('settings.database.subtitle') }}</p>
      </div>
      <UiButton variant="outline" size="sm" :disabled="pending" @click="refresh()">
        <Icon name="lucide:refresh-cw" class="h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5" :class="pending ? 'animate-spin' : ''" />
        {{ t('app.refresh') }}
      </UiButton>
    </div>

    <!-- Live status -->
    <div class="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-gray-500">
            {{ t('settings.database.current') }}
          </p>
          <p class="mt-1 flex items-center gap-2 text-sm font-medium text-gray-900">
            <span
              class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"
              :class="status?.reachable ? 'bg-success-muted text-success' : 'bg-destructive-muted text-destructive'"
            >
              <span class="h-1.5 w-1.5 rounded-full" :class="status?.reachable ? 'bg-success' : 'bg-destructive'" />
              {{ status?.reachable ? t('settings.database.connected') : t('settings.database.unreachable') }}
            </span>
            {{
              status?.driver === 'http'
                ? t('settings.database.driverHttp')
                : t('settings.database.driverBinding')
            }}
          </p>
        </div>
        <dl class="flex gap-6 text-sm">
          <div>
            <dt class="text-xs text-gray-500">{{ t('settings.database.tables') }}</dt>
            <dd class="font-mono font-semibold text-gray-900">{{ status?.tables ?? '—' }}</dd>
          </div>
          <div>
            <dt class="text-xs text-gray-500">{{ t('settings.database.products') }}</dt>
            <dd class="font-mono font-semibold text-gray-900">{{ status?.products ?? '—' }}</dd>
          </div>
        </dl>
      </div>
      <p v-if="status?.error" class="mt-3 rounded-md bg-destructive-muted px-3 py-2 font-mono text-xs text-destructive">
        {{ status.error }}
      </p>
      <p class="mt-3 text-xs leading-relaxed text-gray-500">
        {{
          status?.driver === 'http'
            ? t('settings.database.driverHttpHelp')
            : t('settings.database.driverBindingHelp')
        }}
      </p>
    </div>

    <!-- Credentials tester -->
    <form class="space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm" @submit.prevent="testConnection">
      <div>
        <h2 class="text-base font-semibold text-gray-900">{{ t('settings.database.connectTitle') }}</h2>
        <p class="mt-1 text-xs leading-relaxed text-gray-500">{{ t('settings.database.connectHelp') }}</p>
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-sm font-medium text-gray-700" for="db-account">
            {{ t('settings.database.accountId') }}
          </label>
          <input id="db-account" v-model="form.accountId" type="text" :class="[inputClass, 'font-mono text-xs']" dir="ltr" autocomplete="off">
        </div>
        <div>
          <label class="mb-1.5 block text-sm font-medium text-gray-700" for="db-id">
            {{ t('settings.database.databaseId') }}
          </label>
          <input id="db-id" v-model="form.databaseId" type="text" :class="[inputClass, 'font-mono text-xs']" dir="ltr" autocomplete="off">
        </div>
        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-sm font-medium text-gray-700" for="db-token">
            {{ t('settings.database.apiToken') }}
          </label>
          <div class="relative">
            <input
              id="db-token"
              v-model="form.apiToken"
              :type="showToken ? 'text' : 'password'"
              :class="[inputClass, 'font-mono text-xs ltr:pr-10 rtl:pl-10']"
              dir="ltr"
              autocomplete="new-password"
              :placeholder="status?.hasToken ? t('settings.database.tokenInEnv') : t('settings.database.tokenPlaceholder')"
            >
            <button
              type="button"
              class="absolute top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-600 ltr:right-2 rtl:left-2"
              :aria-label="showToken ? t('settings.storage.hideSecret') : t('settings.storage.showSecret')"
              @click="showToken = !showToken"
            >
              <Icon :name="showToken ? 'lucide:eye-off' : 'lucide:eye'" class="h-4 w-4" />
            </button>
          </div>
          <p class="mt-1 text-xs text-gray-400">{{ t('settings.database.apiTokenHelp') }}</p>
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
            {{ testResult.success ? t('settings.database.testOk') : t('settings.database.testFailed') }}
          </p>
          <p v-if="testResult.success" class="mt-0.5 text-xs">
            {{ t('settings.database.testDetail', { tables: testResult.tables, products: testResult.products ?? 0 }) }}
            <template v-if="testResult.empty"> · {{ t('settings.database.testEmpty') }}</template>
          </p>
          <p v-else class="mt-0.5 font-mono text-xs">
            <template v-if="testResult.step">[{{ testResult.step }}]</template>
            {{ testResult.error }}
          </p>
        </div>
      </div>

      <div class="flex justify-end border-t border-gray-100 pt-4">
        <UiButton type="submit" :loading="testing">
          <Icon name="lucide:plug-zap" class="h-4 w-4 ltr:mr-1.5 rtl:ml-1.5" />
          {{ t('settings.database.test') }}
        </UiButton>
      </div>
    </form>

    <!-- How to apply -->
    <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h2 class="text-base font-semibold text-gray-900">{{ t('settings.database.applyTitle') }}</h2>
      <p class="mt-1 text-xs leading-relaxed text-gray-500">{{ t('settings.database.applyHelp') }}</p>
      <div class="relative mt-3">
        <pre class="overflow-x-auto rounded-md bg-gray-900 px-4 py-3 font-mono text-xs leading-relaxed text-gray-100" dir="ltr">{{ envBlock }}</pre>
        <button
          type="button"
          class="absolute top-2 flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20 ltr:right-2 rtl:left-2"
          @click="copyEnv"
        >
          <Icon :name="copied ? 'lucide:check' : 'lucide:copy'" class="h-3.5 w-3.5" />
          {{ copied ? t('settings.database.copiedShort') : t('settings.database.copy') }}
        </button>
      </div>
    </div>
  </div>
</template>

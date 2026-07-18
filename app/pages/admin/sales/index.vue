<script setup lang="ts">
definePageMeta({
  layout: 'admin',
});

const { t } = useI18n();
const toast = useToast();
const { isAdmin } = useAuth();

// Helper function to add toast (compatible with old code)
const addToast = (options: { title: string; message?: string; type: 'success' | 'error' | 'warning' | 'info' }) => {
  toast.add({
    title: options.title,
    description: options.message,
    type: options.type,
  });
};


// Date range selector
const dateRange = ref('30d');
const customFrom = ref('');
const customTo = ref('');
const searchQuery = ref('');
const sourceFilter = ref(''); // '', 'product', 'reparation'

const dateParams = computed(() => {
  const now = new Date();
  let from: Date;
  let to: Date;
  
  switch (dateRange.value) {
    case 'today':
      from = new Date();
      from.setHours(0, 0, 0, 0);
      to = new Date();
      to.setHours(23, 59, 59, 999);
      break;
    case '30d':
      from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      to = now;
      break;
    case '90d':
      from = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      to = now;
      break;
    case '1y':
      from = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      to = now;
      break;
    case 'custom':
      from = customFrom.value ? new Date(customFrom.value) : new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      to = customTo.value ? new Date(customTo.value) : now;
      break;
    default:
      from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      to = now;
  }
  
  // Use local date components to avoid UTC shift
  const pad = (n: number) => n.toString().padStart(2, '0');
  const toLocalDateStr = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  
  return {
    startDate: toLocalDateStr(from),
    endDate: toLocalDateStr(to),
  };
});

// Fetch sales with date filter and search
const { data: sales, pending, refresh } = await useFetch(() => {
  const params = new URLSearchParams();
  params.append('startDate', dateParams.value.startDate);
  params.append('endDate', dateParams.value.endDate);
  if (searchQuery.value.trim()) {
    params.append('search', searchQuery.value.trim());
  }
  if (sourceFilter.value) {
    params.append('source', sourceFilter.value);
  }
  return `/api/sales?${params.toString()}`;
});

// Watch for search changes with debounce
watch(searchQuery, () => {
  refresh();
});

// Watch for date range and source filter changes
watch([dateRange, customFrom, customTo, sourceFilter], () => {
  refresh();
});

// Fetch settings for currency
const { data: settings } = await useFetch('/api/settings');
const currency = computed(() => settings.value?.currency || 'DZD');

// Cleaning up drafts
const isCleaningDrafts = ref(false);

async function cleanupDrafts() {
  if (!confirm(t('sales.confirm_cleanup_drafts'))) return;
  
  isCleaningDrafts.value = true;
  try {
    const result = await $fetch('/api/sales/__cleanup-drafts', { method: 'POST' });
    addToast({
      title: t('app.success'),
      message: `${(result as any).deletedCount} ${t('sales.drafts_deleted')}`,
      type: 'success',
    });
    await refresh();
  } catch (error: any) {
    addToast({
      title: t('errors.server_error'),
      message: error.message,
      type: 'error',
    });
  } finally {
    isCleaningDrafts.value = false;
  }
}

// ── Admin delete sale state ──────────────────────────────────────────────────
const showDeleteModal = ref(false);
const saleToDelete = ref<any>(null);
/** null = modal not open yet; 'soft' | 'hard' = chosen mode */
const deleteMode = ref<'soft' | 'hard'>('hard');
const isDeleting = ref(false);

function openDeleteModal(item: any) {
  saleToDelete.value = item;
  // Default: soft for confirmed, hard for draft/cancelled
  deleteMode.value = item.status === 'confirmed' ? 'soft' : 'hard';
  showDeleteModal.value = true;
}

function closeDeleteModal() {
  showDeleteModal.value = false;
  saleToDelete.value = null;
}

async function confirmDeleteSale() {
  if (!saleToDelete.value) return;
  isDeleting.value = true;
  try {
    const keepInCalc = deleteMode.value === 'soft';
    await $fetch(`/api/sales/${saleToDelete.value.id}`, {
      method: 'DELETE',
      query: { keepInCalculations: keepInCalc },
    });
    addToast({
      title: t('app.success'),
      message: keepInCalc
        ? 'Sale excluded from calculations'
        : 'Sale deleted and stock restored',
      type: 'success',
    });
    closeDeleteModal();
    await refresh();
  } catch (error: any) {
    addToast({
      title: t('errors.server_error'),
      message: error.data?.message || error.message,
      type: 'error',
    });
  } finally {
    isDeleting.value = false;
  }
}

// Legacy single-action delete (non-admin, drafts only) — kept for backward compat
async function deleteSale(saleId: string) {
  if (!confirm(t('sales.confirm_delete'))) return;
  
  try {
    await $fetch(`/api/sales/${saleId}`, { method: 'DELETE' });
    addToast({
      title: t('app.success'),
      message: t('sales.sale_deleted'),
      type: 'success',
    });
    await refresh();
  } catch (error: any) {
    addToast({
      title: t('errors.server_error'),
      message: error.data?.message || error.message,
      type: 'error',
    });
  }
}

// Format currency
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: currency.value,
  }).format(value);
};

// Format date
const formatDate = (date: Date | string) => {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

// Check if there are draft sales
const hasDraftSales = computed(() => 
  (sales.value || []).some((s: any) => s.status === 'draft')
);

// Table columns
const columns = [
  { key: 'id', label: 'ID' },
  { key: 'type', label: t('sales.type') },
  { key: 'createdAt', label: t('sales.sale_date') },
  { key: 'customer', label: t('sales.customer') },
  { key: 'items', label: t('sales.sale_items') },
  { key: 'total', label: t('sales.total') },
  { key: 'status', label: t('app.status') },
  { key: 'actions', label: t('app.actions') },
];

// Get status color
const getStatusColor = (status: string) => {
  switch (status) {
    case 'confirmed':
      return 'bg-green-100 text-green-800';
    case 'draft':
      return 'bg-yellow-100 text-yellow-800';
    case 'cancelled':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};
</script>

<template>
  <div class="space-y-6">
    <!-- Filters -->
    <div class="bg-white rounded-lg border border-gray-200 p-4">
      <div class="flex flex-wrap items-center gap-3">
        <!-- Search -->
        <div class="flex-1 min-w-[250px]">
          <div class="relative">
            <Icon name="lucide:search" class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              v-model="searchQuery"
              type="text" 
              :placeholder="t('sales.search_placeholder')"
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        <!-- Source Type Filter -->
        <select v-model="sourceFilter" class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="">{{ t('sales.all_types') }}</option>
          <option value="product">{{ t('sales.product_sales') }}</option>
          <option value="reparation">{{ t('sales.reparation_sales') }}</option>
        </select>
        
        <!-- Date Range Selector -->
        <select v-model="dateRange" class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="today">{{ t('finance.today') }}</option>
          <option value="30d">{{ t('finance.last_30_days') }}</option>
          <option value="90d">{{ t('finance.last_90_days') }}</option>
          <option value="1y">{{ t('finance.last_year') }}</option>
          <option value="custom">{{ t('finance.custom') }}</option>
        </select>
        
        <input 
          v-if="dateRange === 'custom'" 
          v-model="customFrom" 
          type="date" 
          class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
        />
        <span v-if="dateRange === 'custom'" class="text-gray-500 text-sm">{{ t('app.to') }}</span>
        <input 
          v-if="dateRange === 'custom'" 
          v-model="customTo" 
          type="date" 
          class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
        />
      </div>
    </div>
    
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">{{ t('sales.title') }}</h1>
        <p class="mt-1 text-sm text-gray-500">{{ t('sales.description') }}</p>
      </div>
      <div class="flex items-center gap-3">
        <UiButton 
          v-if="hasDraftSales"
          variant="outline" 
          :loading="isCleaningDrafts"
          @click="cleanupDrafts"
        >
          <Icon name="lucide:trash-2" class="h-4 w-4 mr-2" />
          {{ t('sales.cleanup_drafts') }}
        </UiButton>
        <NuxtLink to="/admin/sales/draft">
          <UiButton variant="outline">
            <Icon name="lucide:file-edit" class="h-4 w-4 mr-2" />
            {{ t('sales.drafts') }}
          </UiButton>
        </NuxtLink>
        <NuxtLink to="/admin/stock/scan">
          <UiButton variant="primary">
            <Icon name="lucide:plus" class="h-4 w-4 mr-2" />
            {{ t('sales.create_sale') }}
          </UiButton>
        </NuxtLink>
      </div>
    </div>

    <!-- Sales Table -->
    <UiDataTable
      :columns="columns"
      :data="sales || []"
      :loading="pending"
      :empty-title="t('sales.no_sales')"
      :empty-description="t('sales.no_sales_description')"
      empty-icon="lucide:receipt"
      hoverable
    >
      <template #id="{ item }">
        <span class="font-mono text-xs text-gray-500">
          {{ item.id.slice(0, 12) }}...
        </span>
      </template>

      <template #type="{ item }">
        <span
          v-if="item.sourceType === 'reparation'"
          class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
        >
          <Icon name="lucide:wrench" class="h-3 w-3" />
          {{ t('sales.reparation') }}
        </span>
        <span
          v-else
          class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
        >
          <Icon name="lucide:package" class="h-3 w-3" />
          {{ t('sales.product') }}
        </span>
      </template>
      
      <template #createdAt="{ item }">
        {{ formatDate(item.createdAt) }}
      </template>
      
      <template #customer="{ item }">
        {{ item.customer?.name || item.supplier?.name || '-' }}
      </template>
      
      <template #items="{ item }">
        <span v-if="item.sourceType === 'reparation'" class="text-gray-600 text-sm">
          {{ (item.reportedIssue || '').substring(0, 40) }}{{ (item.reportedIssue || '').length > 40 ? '...' : '' }}
        </span>
        <span v-else class="text-gray-600">
          {{ item.items?.length || 0 }} {{ t('sales.sale_items') }}
        </span>
      </template>
      
      <template #total="{ item }">
        <span class="font-medium text-gray-900">
          {{ formatCurrency(item.totalAmount || 0) }}
        </span>
      </template>
      
      <template #status="{ item }">
        <span
          class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
          :class="getStatusColor(item.status)"
        >
          {{ t(`sales.${item.status}`) }}
        </span>
      </template>
      
      <template #actions="{ item }">
        <div class="flex items-center gap-1">
          <UiButton
            variant="ghost"
            size="sm"
            @click="navigateTo(item.sourceType === 'reparation' ? `/admin/reparations/${item.id}` : `/admin/sales/${item.id}`)"
          >
            <Icon name="lucide:eye" class="h-4 w-4" />
          </UiButton>

          <!-- Admin: delete any sale -->
          <button
            v-if="isAdmin && item.sourceType === 'product'"
            type="button"
            class="inline-flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
            title="Delete sale"
            @click.stop="openDeleteModal(item)"
          >
            <Icon name="lucide:trash-2" class="h-4 w-4" />
          </button>

          <!-- Non-admin: only drafts -->
          <UiButton 
            v-else-if="!isAdmin && item.sourceType === 'product' && item.status === 'draft'" 
            variant="ghost" 
            size="sm"
            @click="deleteSale(item.id)"
          >
            <Icon name="lucide:trash-2" class="h-4 w-4 text-red-500" />
          </UiButton>
        </div>
      </template>
    </UiDataTable>
  </div>

  <!-- ─────────────────────────────────────────────────────────────────────────
       Admin Delete Sale Modal
       ───────────────────────────────────────────────────────────────────────── -->
  <Teleport to="body">
    <Transition name="sale-delete-modal">
      <div
        v-if="showDeleteModal && saleToDelete"
        class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-sale-modal-title"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="closeDeleteModal" />

        <!-- Panel -->
        <div class="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10">
          <div class="h-1.5 w-full bg-gradient-to-r from-red-500 via-red-600 to-orange-500" />
          <div class="p-6">
            <!-- Icon + Title -->
            <div class="flex items-start gap-4">
              <div class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-red-100">
                <Icon name="lucide:receipt" class="h-5 w-5 text-red-600" />
              </div>
              <div>
                <h2 id="delete-sale-modal-title" class="text-base font-bold text-gray-900">
                  Delete Sale
                </h2>
                <p class="mt-1 text-sm text-gray-500">
                  Choose how to handle this sale record.
                  <span v-if="saleToDelete.status === 'confirmed'" class="font-medium text-orange-600">
                    This is a confirmed sale.
                  </span>
                </p>
              </div>
            </div>

            <!-- Mode selection (only for confirmed sales) -->
            <div v-if="saleToDelete.status === 'confirmed'" class="mt-5 space-y-3">
              <!-- Option: Soft delete -->
              <label
                class="flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition-colors"
                :class="deleteMode === 'soft' ? 'border-amber-400 bg-amber-50' : 'border-gray-200 bg-white hover:bg-gray-50'"
              >
                <input
                  v-model="deleteMode"
                  type="radio"
                  value="soft"
                  class="mt-0.5 h-4 w-4 text-amber-500 border-gray-300 focus:ring-amber-400"
                />
                <div>
                  <div class="flex items-center gap-2">
                    <Icon name="lucide:archive" class="h-4 w-4 text-amber-600" />
                    <span class="text-sm font-semibold text-gray-900">Keep in history (exclude from calculations)</span>
                  </div>
                  <p class="mt-1 text-xs text-gray-500">
                    The sale record is preserved for audit purposes but removed from revenue reports and dashboards.
                    <strong>Stock is NOT restored</strong> — goods already left the warehouse.
                  </p>
                </div>
              </label>

              <!-- Option: Hard delete -->
              <label
                class="flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition-colors"
                :class="deleteMode === 'hard' ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white hover:bg-gray-50'"
              >
                <input
                  v-model="deleteMode"
                  type="radio"
                  value="hard"
                  class="mt-0.5 h-4 w-4 text-red-500 border-gray-300 focus:ring-red-400"
                />
                <div>
                  <div class="flex items-center gap-2">
                    <Icon name="lucide:trash-2" class="h-4 w-4 text-red-600" />
                    <span class="text-sm font-semibold text-gray-900">Remove completely (restore stock)</span>
                  </div>
                  <p class="mt-1 text-xs text-gray-500">
                    Permanently deletes all records for this sale including items and payments.
                    <strong>Stock quantities are restored</strong> to their products.
                  </p>
                </div>
              </label>
            </div>

            <!-- Draft/cancelled: just confirm hard delete -->
            <div v-else class="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <div class="flex items-center gap-2 text-sm text-gray-700">
                <Icon name="lucide:info" class="h-4 w-4 text-gray-400 flex-shrink-0" />
                This is a <strong class="mx-1">{{ saleToDelete.status }}</strong> sale — it will be permanently deleted.
                No stock will be restored.
              </div>
            </div>

            <!-- Warning -->
            <div class="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-600">
              <Icon name="lucide:triangle-alert" class="inline-block h-3.5 w-3.5 mr-1 mb-0.5" />
              This action cannot be undone.
            </div>

            <!-- Actions -->
            <div class="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                class="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                @click="closeDeleteModal"
              >
                Cancel
              </button>
              <button
                type="button"
                :disabled="isDeleting"
                class="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                @click="confirmDeleteSale"
              >
                <Icon v-if="isDeleting" name="lucide:loader-2" class="h-4 w-4 animate-spin" />
                <Icon v-else name="lucide:trash-2" class="h-4 w-4" />
                {{ isDeleting ? 'Deleting…' : deleteMode === 'soft' ? 'Exclude from Calculations' : 'Delete Sale' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sale-delete-modal-enter-active,
.sale-delete-modal-leave-active {
  transition: opacity 0.2s ease;
}
.sale-delete-modal-enter-from,
.sale-delete-modal-leave-to {
  opacity: 0;
}
</style>

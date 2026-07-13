<script setup lang="ts">
/**
 * Live product search (debounced 250ms) with a results dropdown:
 * thumbnails + prices, full keyboard navigation (↑ ↓ Enter Esc),
 * loading / empty / error states and a "view all results" footer.
 */
const props = withDefaults(defineProps<{ autofocus?: boolean }>(), { autofocus: false });
const emit = defineEmits<{ navigated: [] }>();

const { t } = useI18n();
const router = useRouter();
const route = useRoute();
const { formatPrice } = useShopPrice();

interface SearchItem {
  id: string;
  slug: string;
  name: string;
  brand: string | null;
  price: number;
  image: { url: string; alt: string | null } | null;
}

const query = ref((route.query.q as string) || '');
const results = ref<SearchItem[]>([]);
const total = ref(0);
const open = ref(false);
const loading = ref(false);
const errored = ref(false);
const activeIndex = ref(-1);
const inputEl = ref<HTMLInputElement>();
const rootEl = ref<HTMLElement>();

let debounceTimer: ReturnType<typeof setTimeout> | null = null;
let requestSeq = 0;

watch(query, (q) => {
  if (debounceTimer) clearTimeout(debounceTimer);
  errored.value = false;
  if (q.trim().length < 2) {
    results.value = [];
    total.value = 0;
    open.value = false;
    loading.value = false;
    return;
  }
  loading.value = true;
  open.value = true;
  debounceTimer = setTimeout(runSearch, 250);
});

async function runSearch() {
  const seq = ++requestSeq;
  try {
    const res = await $fetch<{ items: SearchItem[]; total: number }>('/api/shop/search', {
      query: { q: query.value.trim() },
    });
    if (seq !== requestSeq) return; // a newer keystroke superseded this one
    results.value = res.items;
    total.value = res.total;
    activeIndex.value = res.items.length > 0 ? 0 : -1;
    errored.value = false;
  } catch {
    if (seq !== requestSeq) return;
    results.value = [];
    total.value = 0;
    errored.value = true;
  } finally {
    if (seq === requestSeq) loading.value = false;
  }
}

function goToProduct(item: SearchItem) {
  close();
  emit('navigated');
  router.push(`/product/${item.slug}`);
}

function goToAll() {
  const q = query.value.trim();
  if (!q) return;
  close();
  emit('navigated');
  router.push({ path: '/shop', query: { q } });
}

function close() {
  open.value = false;
  activeIndex.value = -1;
}

function onKeydown(e: KeyboardEvent) {
  if (!open.value && ['ArrowDown', 'ArrowUp'].includes(e.key) && results.value.length) {
    open.value = true;
    return;
  }
  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      // The row after the last result is the "view all" footer
      activeIndex.value = Math.min(activeIndex.value + 1, results.value.length);
      break;
    case 'ArrowUp':
      e.preventDefault();
      activeIndex.value = Math.max(activeIndex.value - 1, 0);
      break;
    case 'Enter':
      e.preventDefault();
      if (open.value && activeIndex.value >= 0 && activeIndex.value < results.value.length) {
        goToProduct(results.value[activeIndex.value]!);
      } else {
        goToAll();
      }
      break;
    case 'Escape':
      close();
      inputEl.value?.blur();
      break;
  }
}

function onClickOutside(e: MouseEvent) {
  if (rootEl.value && !rootEl.value.contains(e.target as Node)) close();
}
onMounted(() => {
  document.addEventListener('click', onClickOutside);
  if (props.autofocus) inputEl.value?.focus();
});
onBeforeUnmount(() => document.removeEventListener('click', onClickOutside));
</script>

<template>
  <div ref="rootEl" class="relative w-full">
    <form role="search" @submit.prevent="goToAll">
      <Icon
        name="lucide:search"
        class="pointer-events-none absolute top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-gray-400 ltr:left-3 rtl:right-3"
      />
      <input
        ref="inputEl"
        v-model="query"
        type="search"
        role="combobox"
        :aria-expanded="open"
        aria-autocomplete="list"
        aria-controls="searchbox-results"
        :placeholder="t('store.nav.searchPlaceholder')"
        :aria-label="t('store.nav.searchPlaceholder')"
        class="h-10 w-full rounded-full border border-gray-200 bg-gray-50 text-sm text-ink placeholder:text-gray-400 focus:border-cobalt-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cobalt-100 ltr:pl-9 ltr:pr-9 rtl:pr-9 rtl:pl-9"
        @keydown="onKeydown"
        @focus="query.trim().length >= 2 && (open = true)"
      >
      <span
        v-if="loading"
        class="absolute top-1/2 -translate-y-1/2 ltr:right-3 rtl:left-3"
        aria-hidden="true"
      >
        <Icon name="lucide:loader-2" class="h-4 w-4 animate-spin text-cobalt-500" />
      </span>
    </form>

    <!-- Results dropdown -->
    <Transition name="search-drop">
      <div
        v-if="open"
        id="searchbox-results"
        class="absolute top-12 z-50 w-full min-w-72 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl ltr:right-0 rtl:left-0"
        role="listbox"
      >
        <!-- Error -->
        <div v-if="errored" class="flex items-center gap-2 px-4 py-5 text-sm text-red-600">
          <Icon name="lucide:alert-circle" class="h-4 w-4 shrink-0" />
          {{ t('store.search.error') }}
        </div>

        <!-- Empty -->
        <div v-else-if="!loading && results.length === 0" class="px-4 py-5 text-sm text-gray-500">
          {{ t('store.search.empty', { query: query.trim() }) }}
        </div>

        <!-- Results -->
        <ul v-else class="max-h-96 overflow-y-auto py-1.5">
          <li v-for="(item, i) in results" :key="item.id" role="option" :aria-selected="i === activeIndex">
            <button
              type="button"
              class="flex w-full items-center gap-3 px-3 py-2 text-start transition-colors"
              :class="i === activeIndex ? 'bg-cobalt-50' : 'hover:bg-gray-50'"
              @click="goToProduct(item)"
              @mousemove="activeIndex = i"
            >
              <span
                class="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg p-1"
                :class="tileClassFor(item.id)"
              >
                <img
                  v-if="item.image"
                  :src="item.image.url"
                  :alt="item.image.alt || ''"
                  loading="lazy"
                  class="h-full w-full object-contain"
                >
                <Icon v-else name="lucide:smartphone" class="h-4.5 w-4.5 text-gray-400" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm font-medium text-ink">{{ item.name }}</span>
                <span v-if="item.brand" class="block text-xs text-gray-400">{{ item.brand }}</span>
              </span>
              <span class="shrink-0 font-display text-sm font-semibold text-cobalt-700">
                {{ formatPrice(item.price) }}
              </span>
            </button>
          </li>
        </ul>

        <!-- View all footer -->
        <button
          v-if="results.length > 0"
          type="button"
          class="flex w-full items-center justify-center gap-1.5 border-t border-gray-100 px-4 py-2.5 text-sm font-semibold transition-colors"
          :class="activeIndex === results.length ? 'bg-cobalt-50 text-cobalt-700' : 'text-cobalt-600 hover:bg-gray-50'"
          @click="goToAll"
          @mousemove="activeIndex = results.length"
        >
          {{ t('store.search.viewAll', { count: total }) }}
          <Icon name="lucide:arrow-right" class="h-3.5 w-3.5 rtl:rotate-180" />
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.search-drop-enter-active,
.search-drop-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.search-drop-enter-from,
.search-drop-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
@media (prefers-reduced-motion: reduce) {
  .search-drop-enter-active,
  .search-drop-leave-active {
    transition: none;
  }
}
</style>

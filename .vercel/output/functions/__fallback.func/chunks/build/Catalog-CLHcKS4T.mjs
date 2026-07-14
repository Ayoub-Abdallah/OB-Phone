import { a as useI18n, c as useRoute, f as useRouter, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import __nuxt_component_3 from './ProductCard-MWrBbI11.mjs';
import { u as useShopPrice } from './useShop-CuvKZEiL.mjs';

const _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: "animate-pulse",
    "aria-hidden": "true"
  }, _attrs))}><div class="aspect-square rounded-3xl bg-gray-100"></div><div class="mt-3 space-y-2 px-1"><div class="h-3 w-1/3 rounded bg-gray-100"></div><div class="h-4 w-3/4 rounded bg-gray-100"></div><div class="h-4 w-1/4 rounded bg-gray-100"></div></div></div>`);
}
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/ProductCardSkeleton.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]), { __name: "StoreProductCardSkeleton" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Catalog",
  __ssrInlineRender: true,
  props: {
    fixedCategory: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const route = useRoute();
    useRouter();
    const { formatPrice } = useShopPrice();
    const { data: categories } = useFetch("/api/shop/categories", {
      key: "shop-categories",
      getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key]
    }, "$bnlh_e-Z-u");
    const q = computed(() => route.query.q || "");
    const page = computed(() => Math.max(1, Number(route.query.page) || 1));
    const sort = computed(() => route.query.sort || "new");
    const brand = computed(() => route.query.brand || "");
    const minPrice = computed(() => route.query.minPrice || "");
    const maxPrice = computed(() => route.query.maxPrice || "");
    const categorySlug = computed(
      () => props.fixedCategory || route.query.category || ""
    );
    const query = computed(() => ({
      ...q.value ? { q: q.value } : {},
      ...categorySlug.value ? { category: categorySlug.value } : {},
      ...brand.value ? { brand: brand.value } : {},
      ...minPrice.value ? { minPrice: minPrice.value } : {},
      ...maxPrice.value ? { maxPrice: maxPrice.value } : {},
      sort: sort.value,
      page: page.value,
      perPage: 12
    }));
    const { data, pending } = useFetch("/api/shop/products", {
      key: "shop-catalog",
      query,
      watch: [query]
    }, "$xJfdnWd2zd");
    const items = computed(() => data.value?.items || []);
    const total = computed(() => data.value?.total || 0);
    const totalPages = computed(() => Math.max(1, Math.ceil(total.value / 12)));
    const facets = computed(() => data.value?.facets || { brands: [], price: null });
    const priceMinInput = ref(minPrice.value);
    const priceMaxInput = ref(maxPrice.value);
    watch([minPrice, maxPrice], () => {
      priceMinInput.value = minPrice.value;
      priceMaxInput.value = maxPrice.value;
    });
    const filtersOpen = ref(false);
    const hasActiveFilters = computed(
      () => !!brand.value || !!minPrice.value || !!maxPrice.value || !props.fixedCategory && !!categorySlug.value
    );
    const pagesToShow = computed(() => {
      const pages = [];
      const start = Math.max(1, page.value - 2);
      const end = Math.min(totalPages.value, start + 4);
      for (let p = start; p <= end; p++) pages.push(p);
      return pages;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_StoreProductCardSkeleton = __nuxt_component_1;
      const _component_StoreProductCard = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-7xl px-4 py-8 font-store sm:px-6" }, _attrs))}><div class="flex flex-col gap-8 lg:flex-row"><aside class="w-full shrink-0 lg:w-60"><button type="button" class="mb-3 flex w-full items-center justify-between rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-ink lg:hidden"${ssrRenderAttr("aria-expanded", unref(filtersOpen))}>${ssrInterpolate(unref(t)("store.catalog.filters"))} `);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(filtersOpen) ? "lucide:chevron-up" : "lucide:chevron-down",
        class: "h-4 w-4"
      }, null, _parent));
      _push(`</button><div class="${ssrRenderClass([unref(filtersOpen) ? "block" : "hidden lg:block", "space-y-7"])}">`);
      if (!__props.fixedCategory) {
        _push(`<div><h2 class="mb-3 font-display text-sm font-semibold text-ink">${ssrInterpolate(unref(t)("store.catalog.categories"))}</h2><ul class="space-y-1"><li><button type="button" class="${ssrRenderClass([!unref(categorySlug) ? "bg-cobalt-50 font-semibold text-cobalt-700" : "text-gray-600 hover:bg-gray-50", "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-colors"])}">${ssrInterpolate(unref(t)("store.catalog.allCategories"))}</button></li><!--[-->`);
        ssrRenderList(unref(categories) || [], (cat) => {
          _push(`<li><button type="button" class="${ssrRenderClass([unref(categorySlug) === cat.slug ? "bg-cobalt-50 font-semibold text-cobalt-700" : "text-gray-600 hover:bg-gray-50", "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-colors"])}"><span class="${ssrRenderClass(cat.parentId ? "ltr:pl-3 rtl:pr-3" : "")}">${ssrInterpolate(cat.name)}</span><span class="text-xs text-gray-400">${ssrInterpolate(cat.count)}</span></button></li>`);
        });
        _push(`<!--]--></ul></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div><h2 class="mb-3 font-display text-sm font-semibold text-ink">${ssrInterpolate(unref(t)("store.catalog.price"))}</h2><form class="flex items-center gap-2"><input${ssrRenderAttr("value", unref(priceMinInput))} type="number" min="0"${ssrRenderAttr("placeholder", unref(t)("store.catalog.min"))}${ssrRenderAttr("aria-label", unref(t)("store.catalog.minPrice"))} class="h-9 w-full min-w-0 rounded-lg border border-gray-200 px-2.5 text-sm focus:border-cobalt-400 focus:outline-none focus:ring-2 focus:ring-cobalt-100"><span class="text-gray-300">-</span><input${ssrRenderAttr("value", unref(priceMaxInput))} type="number" min="0"${ssrRenderAttr("placeholder", unref(t)("store.catalog.max"))}${ssrRenderAttr("aria-label", unref(t)("store.catalog.maxPrice"))} class="h-9 w-full min-w-0 rounded-lg border border-gray-200 px-2.5 text-sm focus:border-cobalt-400 focus:outline-none focus:ring-2 focus:ring-cobalt-100"><button type="submit" class="flex h-9 w-10 shrink-0 items-center justify-center rounded-lg bg-ink text-white transition-colors hover:bg-cobalt-600"${ssrRenderAttr("aria-label", unref(t)("store.catalog.applyPrice"))}>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:arrow-right",
        class: "h-4 w-4 rtl:rotate-180"
      }, null, _parent));
      _push(`</button></form>`);
      if (unref(facets).price) {
        _push(`<p class="mt-2 text-xs text-gray-400">${ssrInterpolate(unref(formatPrice)(unref(facets).price.min))} - ${ssrInterpolate(unref(formatPrice)(unref(facets).price.max))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(facets).brands.length) {
        _push(`<div><h2 class="mb-3 font-display text-sm font-semibold text-ink">${ssrInterpolate(unref(t)("store.catalog.brand"))}</h2><ul class="space-y-1"><!--[-->`);
        ssrRenderList(unref(facets).brands, (b) => {
          _push(`<li><button type="button" class="${ssrRenderClass([unref(brand) === b.name ? "bg-cobalt-50 font-semibold text-cobalt-700" : "text-gray-600 hover:bg-gray-50", "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-colors"])}">${ssrInterpolate(b.name)} <span class="text-xs text-gray-400">${ssrInterpolate(b.count)}</span></button></li>`);
        });
        _push(`<!--]--></ul></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(hasActiveFilters)) {
        _push(`<button type="button" class="text-sm font-medium text-cobalt-600 hover:text-cobalt-700">${ssrInterpolate(unref(t)("store.catalog.clearFilters"))}</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></aside><div class="min-w-0 flex-1"><div class="mb-5 flex flex-wrap items-center justify-between gap-3"><p class="text-sm text-gray-500" aria-live="polite">`);
      if (unref(q)) {
        _push(`<!--[-->${ssrInterpolate(unref(t)("store.catalog.resultsFor", { count: unref(total), query: unref(q) }))}<!--]-->`);
      } else {
        _push(`<!--[-->${ssrInterpolate(unref(t)("store.catalog.results", { count: unref(total) }))}<!--]-->`);
      }
      _push(`</p><label class="flex items-center gap-2 text-sm text-gray-600">${ssrInterpolate(unref(t)("store.catalog.sortBy"))} <select${ssrRenderAttr("value", unref(sort))} class="h-9 rounded-lg border border-gray-200 bg-white px-2 text-sm text-ink focus:border-cobalt-400 focus:outline-none focus:ring-2 focus:ring-cobalt-100"><option value="new">${ssrInterpolate(unref(t)("store.catalog.sort.new"))}</option><option value="price-asc">${ssrInterpolate(unref(t)("store.catalog.sort.priceAsc"))}</option><option value="price-desc">${ssrInterpolate(unref(t)("store.catalog.sort.priceDesc"))}</option><option value="name">${ssrInterpolate(unref(t)("store.catalog.sort.name"))}</option></select></label></div>`);
      if (unref(pending)) {
        _push(`<div class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-4"><!--[-->`);
        ssrRenderList(8, (i) => {
          _push(ssrRenderComponent(_component_StoreProductCardSkeleton, { key: i }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else if (unref(items).length) {
        _push(`<div class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-4"><!--[-->`);
        ssrRenderList(unref(items), (item, i) => {
          _push(ssrRenderComponent(_component_StoreProductCard, {
            key: item.id,
            product: item,
            eager: i < 4
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="flex flex-col items-center gap-3 py-20 text-center">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:package-search",
          class: "h-10 w-10 text-gray-300"
        }, null, _parent));
        _push(`<p class="font-display text-lg font-semibold text-ink">${ssrInterpolate(unref(t)("store.catalog.empty.title"))}</p><p class="max-w-sm text-sm text-gray-500">${ssrInterpolate(unref(t)("store.catalog.empty.description"))}</p>`);
        if (unref(hasActiveFilters) || unref(q)) {
          _push(`<button type="button" class="mt-2 rounded-full bg-ink px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-cobalt-600">${ssrInterpolate(unref(t)("store.catalog.clearFilters"))}</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      }
      if (unref(totalPages) > 1) {
        _push(`<nav class="mt-10 flex items-center justify-center gap-1.5"${ssrRenderAttr("aria-label", unref(t)("store.catalog.pagination"))}><button type="button" class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-colors hover:bg-gray-50 disabled:opacity-30"${ssrIncludeBooleanAttr(unref(page) <= 1) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("store.catalog.prevPage"))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-left",
          class: "h-4 w-4 rtl:rotate-180"
        }, null, _parent));
        _push(`</button><!--[-->`);
        ssrRenderList(unref(pagesToShow), (p) => {
          _push(`<button type="button" class="${ssrRenderClass([p === unref(page) ? "bg-ink text-white" : "text-gray-600 hover:bg-gray-50", "h-9 w-9 rounded-full text-sm font-medium transition-colors"])}"${ssrRenderAttr("aria-current", p === unref(page) ? "page" : void 0)}>${ssrInterpolate(p)}</button>`);
        });
        _push(`<!--]--><button type="button" class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-colors hover:bg-gray-50 disabled:opacity-30"${ssrIncludeBooleanAttr(unref(page) >= unref(totalPages)) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("store.catalog.nextPage"))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-right",
          class: "h-4 w-4 rtl:rotate-180"
        }, null, _parent));
        _push(`</button></nav>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/Catalog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main, { __name: "StoreCatalog" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=Catalog-CLHcKS4T.mjs.map

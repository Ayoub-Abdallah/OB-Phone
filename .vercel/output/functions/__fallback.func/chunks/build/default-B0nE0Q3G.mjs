import { _ as __nuxt_component_0$2 } from './nuxt-link-CKeP9Dwu.mjs';
import { a as useI18n, _ as __nuxt_component_0$1, f as useRouter, c as useRoute, e as useFetch } from './server.mjs';
import { a as useShopConfig, u as useShopPrice, t as tileClassFor } from './useShop-CuvKZEiL.mjs';
import { defineComponent, mergeProps, computed, unref, withCtx, createTextVNode, toDisplayString, useSSRContext, ref, watch, createVNode, createBlock, createCommentVNode, openBlock } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { u as useCartStore } from './cart-BJP3puJb.mjs';
import { b0 as whatsappLink, b1 as formatPhone } from '../nitro/nitro.mjs';
import 'pinia';
import 'vue-router';
import '@vue/shared';
import 'perfect-debounce';
import '@iconify/vue';
import '@iconify/utils/lib/css/icon';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';
import 'aws4fetch';
import 'drizzle-orm';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import 'node:crypto';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/d1';
import 'drizzle-orm/sqlite-proxy';
import 'drizzle-orm/sqlite-core';
import '@iconify/utils';
import 'consola';

const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "SearchBox",
  __ssrInlineRender: true,
  props: {
    autofocus: { type: Boolean, default: false }
  },
  emits: ["navigated"],
  setup(__props, { emit: __emit }) {
    const { t } = useI18n();
    useRouter();
    const route = useRoute();
    const { formatPrice } = useShopPrice();
    const query = ref(route.query.q || "");
    const results = ref([]);
    const total = ref(0);
    const open = ref(false);
    const loading = ref(false);
    const errored = ref(false);
    const activeIndex = ref(-1);
    ref();
    const rootEl = ref();
    let debounceTimer = null;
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
        const res = await $fetch("/api/shop/search", {
          query: { q: query.value.trim() }
        });
        if (seq !== requestSeq) return;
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
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "rootEl",
        ref: rootEl,
        class: "relative w-full"
      }, _attrs))} data-v-7fbad057><form role="search" data-v-7fbad057>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:search",
        class: "pointer-events-none absolute top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-gray-400 ltr:left-3 rtl:right-3"
      }, null, _parent));
      _push(`<input${ssrRenderAttr("value", unref(query))} type="search" role="combobox"${ssrRenderAttr("aria-expanded", unref(open))} aria-autocomplete="list" aria-controls="searchbox-results"${ssrRenderAttr("placeholder", unref(t)("store.nav.searchPlaceholder"))}${ssrRenderAttr("aria-label", unref(t)("store.nav.searchPlaceholder"))} class="h-10 w-full rounded-full border border-gray-200 bg-gray-50 text-sm text-ink placeholder:text-gray-400 focus:border-cobalt-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cobalt-100 ltr:pl-9 ltr:pr-9 rtl:pr-9 rtl:pl-9" data-v-7fbad057>`);
      if (unref(loading)) {
        _push(`<span class="absolute top-1/2 -translate-y-1/2 ltr:right-3 rtl:left-3" aria-hidden="true" data-v-7fbad057>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-4 w-4 animate-spin text-cobalt-500"
        }, null, _parent));
        _push(`</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</form>`);
      if (unref(open)) {
        _push(`<div id="searchbox-results" class="absolute top-12 z-50 w-full min-w-72 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl ltr:right-0 rtl:left-0" role="listbox" data-v-7fbad057>`);
        if (unref(errored)) {
          _push(`<div class="flex items-center gap-2 px-4 py-5 text-sm text-red-600" data-v-7fbad057>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:alert-circle",
            class: "h-4 w-4 shrink-0"
          }, null, _parent));
          _push(` ${ssrInterpolate(unref(t)("store.search.error"))}</div>`);
        } else if (!unref(loading) && unref(results).length === 0) {
          _push(`<div class="px-4 py-5 text-sm text-gray-500" data-v-7fbad057>${ssrInterpolate(unref(t)("store.search.empty", { query: unref(query).trim() }))}</div>`);
        } else {
          _push(`<ul class="max-h-96 overflow-y-auto py-1.5" data-v-7fbad057><!--[-->`);
          ssrRenderList(unref(results), (item, i) => {
            _push(`<li role="option"${ssrRenderAttr("aria-selected", i === unref(activeIndex))} data-v-7fbad057><button type="button" class="${ssrRenderClass([i === unref(activeIndex) ? "bg-cobalt-50" : "hover:bg-gray-50", "flex w-full items-center gap-3 px-3 py-2 text-start transition-colors"])}" data-v-7fbad057><span class="${ssrRenderClass([("tileClassFor" in _ctx ? _ctx.tileClassFor : unref(tileClassFor))(item.id), "flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg p-1"])}" data-v-7fbad057>`);
            if (item.image) {
              _push(`<img${ssrRenderAttr("src", item.image.url)}${ssrRenderAttr("alt", item.image.alt || "")} loading="lazy" class="h-full w-full object-contain" data-v-7fbad057>`);
            } else {
              _push(ssrRenderComponent(_component_Icon, {
                name: "lucide:smartphone",
                class: "h-4.5 w-4.5 text-gray-400"
              }, null, _parent));
            }
            _push(`</span><span class="min-w-0 flex-1" data-v-7fbad057><span class="block truncate text-sm font-medium text-ink" data-v-7fbad057>${ssrInterpolate(item.name)}</span>`);
            if (item.brand) {
              _push(`<span class="block text-xs text-gray-400" data-v-7fbad057>${ssrInterpolate(item.brand)}</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</span><span class="shrink-0 font-display text-sm font-semibold text-cobalt-700" data-v-7fbad057>${ssrInterpolate(unref(formatPrice)(item.price))}</span></button></li>`);
          });
          _push(`<!--]--></ul>`);
        }
        if (unref(results).length > 0) {
          _push(`<button type="button" class="${ssrRenderClass([unref(activeIndex) === unref(results).length ? "bg-cobalt-50 text-cobalt-700" : "text-cobalt-600 hover:bg-gray-50", "flex w-full items-center justify-center gap-1.5 border-t border-gray-100 px-4 py-2.5 text-sm font-semibold transition-colors"])}" data-v-7fbad057>${ssrInterpolate(unref(t)("store.search.viewAll", { count: unref(total) }))} `);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:arrow-right",
            class: "h-3.5 w-3.5 rtl:rotate-180"
          }, null, _parent));
          _push(`</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/SearchBox.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_1$1 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$3, [["__scopeId", "data-v-7fbad057"]]), { __name: "StoreSearchBox" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "Header",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale, setLocale } = useI18n();
    const route = useRoute();
    const cart = useCartStore();
    const { config } = useShopConfig();
    const { data: categories } = useFetch("/api/shop/categories", {
      key: "shop-categories",
      getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key]
    }, "$2Kg3wOmRMe");
    const topCategories = computed(
      () => (categories.value || []).filter((c) => !c.parentId).slice(0, 4)
    );
    const mobileOpen = ref(false);
    const langOpen = ref(false);
    const locales = [
      { code: "fr", label: "FR" },
      { code: "en", label: "EN" },
      { code: "ar", label: "ع" }
    ];
    watch(() => route.fullPath, () => {
      mobileOpen.value = false;
      langOpen.value = false;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      const _component_StoreSearchBox = __nuxt_component_1$1;
      const _component_Icon = __nuxt_component_0$1;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "sticky top-0 z-40 border-b border-gray-100 bg-white/90 font-store backdrop-blur supports-[backdrop-filter]:bg-white/75" }, _attrs))} data-v-060a9c47><div class="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6" data-v-060a9c47>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex min-w-0 shrink-0 items-center gap-2.5",
        "aria-label": unref(config)?.businessName || "Atlas"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", unref(config)?.logoUrl || "/branding/logo-small.webp")} alt="" class="h-9 w-auto" data-v-060a9c47${_scopeId}>`);
            if (unref(config)?.showSiteName) {
              _push2(`<span class="hidden truncate font-display text-base font-bold tracking-tight text-ink sm:block" data-v-060a9c47${_scopeId}>${ssrInterpolate(unref(config)?.businessName)}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("img", {
                src: unref(config)?.logoUrl || "/branding/logo-small.webp",
                alt: "",
                class: "h-9 w-auto"
              }, null, 8, ["src"]),
              unref(config)?.showSiteName ? (openBlock(), createBlock("span", {
                key: 0,
                class: "hidden truncate font-display text-base font-bold tracking-tight text-ink sm:block"
              }, toDisplayString(unref(config)?.businessName), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="hidden items-center gap-1 lg:flex"${ssrRenderAttr("aria-label", unref(t)("store.nav.main"))} data-v-060a9c47>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "rounded-full px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-ink",
        "active-class": "!text-cobalt-600"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("store.nav.shop"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("store.nav.shop")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--[-->`);
      ssrRenderList(unref(topCategories), (cat) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: cat.id,
          to: `/category/${cat.slug}`,
          class: "rounded-full px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-ink",
          "active-class": "!text-cobalt-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(cat.name)}`);
            } else {
              return [
                createTextVNode(toDisplayString(cat.name), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav><div class="flex-1" data-v-060a9c47></div><div class="hidden w-52 md:block lg:w-72" data-v-060a9c47>`);
      _push(ssrRenderComponent(_component_StoreSearchBox, null, null, _parent));
      _push(`</div><div class="relative" data-v-060a9c47><button type="button" class="flex h-9 items-center gap-1 rounded-full px-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"${ssrRenderAttr("aria-expanded", unref(langOpen))} data-v-060a9c47>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:globe",
        class: "h-4 w-4"
      }, null, _parent));
      _push(`<span class="uppercase" data-v-060a9c47>${ssrInterpolate(unref(locale))}</span></button>`);
      if (unref(langOpen)) {
        _push(`<div class="absolute top-11 z-50 w-28 overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-lg ltr:right-0 rtl:left-0" data-v-060a9c47><!--[-->`);
        ssrRenderList(locales, (l) => {
          _push(`<button type="button" class="${ssrRenderClass([unref(locale) === l.code ? "font-semibold text-cobalt-600" : "text-gray-700", "flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-gray-50"])}" data-v-060a9c47>${ssrInterpolate(l.label)} `);
          if (unref(locale) === l.code) {
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:check",
              class: "h-3.5 w-3.5"
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        class: "relative flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-gray-50",
        "aria-label": unref(t)("store.nav.cart")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:shopping-bag",
              class: "h-5 w-5"
            }, null, _parent2, _scopeId));
            if (unref(cart).count > 0) {
              _push2(`<span class="absolute -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-cobalt-600 px-1 text-[10px] font-bold text-white ltr:-right-0.5 rtl:-left-0.5" data-v-060a9c47${_scopeId}>${ssrInterpolate(unref(cart).count > 99 ? "99+" : unref(cart).count)}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:shopping-bag",
                class: "h-5 w-5"
              }),
              unref(cart).count > 0 ? (openBlock(), createBlock("span", {
                key: 0,
                class: "absolute -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-cobalt-600 px-1 text-[10px] font-bold text-white ltr:-right-0.5 rtl:-left-0.5"
              }, toDisplayString(unref(cart).count > 99 ? "99+" : unref(cart).count), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="flex h-9 w-9 items-center justify-center rounded-full text-gray-700 hover:bg-gray-50 lg:hidden"${ssrRenderAttr("aria-expanded", unref(mobileOpen))}${ssrRenderAttr("aria-label", unref(t)("store.nav.menu"))} data-v-060a9c47>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(mobileOpen) ? "lucide:x" : "lucide:menu",
        class: "h-5 w-5"
      }, null, _parent));
      _push(`</button></div>`);
      if (unref(mobileOpen)) {
        _push(`<div class="border-t border-gray-100 bg-white px-4 py-4 lg:hidden" data-v-060a9c47><div class="mb-3" data-v-060a9c47>`);
        _push(ssrRenderComponent(_component_StoreSearchBox, {
          autofocus: "",
          onNavigated: ($event) => mobileOpen.value = false
        }, null, _parent));
        _push(`</div><nav class="flex flex-col"${ssrRenderAttr("aria-label", unref(t)("store.nav.main"))} data-v-060a9c47>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop",
          class: "rounded-lg px-3 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-50"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("store.nav.shop"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("store.nav.shop")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--[-->`);
        ssrRenderList(unref(topCategories), (cat) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: cat.id,
            to: `/category/${cat.slug}`,
            class: "rounded-lg px-3 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-50"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(cat.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(cat.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></nav></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/Header.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$2, [["__scopeId", "data-v-060a9c47"]]), { __name: "StoreHeader" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Footer",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { config } = useShopConfig();
    const waHref = computed(
      () => whatsappLink(config.value?.storePhone, config.value?.phoneCountryCode || "+213")
    );
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "border-t border-gray-100 bg-gray-50 font-store" }, _attrs))}><div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3"><div><div class="mb-3 flex items-center gap-2.5"><img${ssrRenderAttr("src", unref(config)?.logoUrl || "/branding/logo-small.webp")} alt="" class="h-8 w-auto">`);
      if (unref(config)?.showSiteName) {
        _push(`<span class="font-display text-base font-bold tracking-tight text-ink">${ssrInterpolate(unref(config)?.businessName)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="max-w-xs text-sm leading-relaxed text-gray-600">${ssrInterpolate(unref(t)("store.footer.tagline"))}</p>`);
      if (unref(config)?.facebookUrl || unref(config)?.instagramUrl || unref(config)?.tiktokUrl) {
        _push(`<div class="mt-4 flex items-center gap-2">`);
        if (unref(config)?.facebookUrl) {
          _push(`<a${ssrRenderAttr("href", unref(config).facebookUrl)} target="_blank" rel="noopener" aria-label="Facebook" class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-cobalt-300 hover:text-cobalt-600">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:facebook",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</a>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(config)?.instagramUrl) {
          _push(`<a${ssrRenderAttr("href", unref(config).instagramUrl)} target="_blank" rel="noopener" aria-label="Instagram" class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-cobalt-300 hover:text-cobalt-600">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:instagram",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</a>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(config)?.tiktokUrl) {
          _push(`<a${ssrRenderAttr("href", unref(config).tiktokUrl)} target="_blank" rel="noopener" aria-label="TikTok" class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-cobalt-300 hover:text-cobalt-600">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:music-2",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</a>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><nav${ssrRenderAttr("aria-label", unref(t)("store.footer.links"))}><h2 class="mb-3 font-display text-sm font-semibold text-ink">${ssrInterpolate(unref(t)("store.footer.links"))}</h2><ul class="space-y-2 text-sm text-gray-600"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "hover:text-cobalt-600"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("store.nav.shop"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("store.nav.shop")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        class: "hover:text-cobalt-600"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("store.nav.cart"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("store.nav.cart")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/#repairs",
        class: "hover:text-cobalt-600"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("store.footer.repairs"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("store.footer.repairs")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></nav><div><h2 class="mb-3 font-display text-sm font-semibold text-ink">${ssrInterpolate(unref(t)("store.footer.contact"))}</h2><ul class="space-y-2 text-sm text-gray-600">`);
      if (unref(config)?.storePhone) {
        _push(`<li class="flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:phone",
          class: "h-4 w-4 shrink-0 text-gray-400"
        }, null, _parent));
        _push(`<a${ssrRenderAttr("href", `tel:${unref(config).storePhone}`)} class="hover:text-cobalt-600" dir="ltr">${ssrInterpolate(unref(formatPhone)(unref(config).storePhone) || unref(config).storePhone)}</a></li>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(waHref)) {
        _push(`<li class="flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:message-circle",
          class: "h-4 w-4 shrink-0 text-gray-400"
        }, null, _parent));
        _push(`<a${ssrRenderAttr("href", unref(waHref))} target="_blank" rel="noopener" class="hover:text-cobalt-600"> WhatsApp </a></li>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(config)?.storeAddress) {
        _push(`<li class="flex items-start gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:map-pin",
          class: "mt-0.5 h-4 w-4 shrink-0 text-gray-400"
        }, null, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/#location",
          class: "hover:text-cobalt-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(config).storeAddress)}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(config).storeAddress), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</ul></div></div><div class="border-t border-gray-100 py-4"><p class="mx-auto max-w-7xl px-4 text-xs text-gray-500 sm:px-6"> © ${ssrInterpolate(unref(year))} ${ssrInterpolate(unref(config)?.businessName || "Atlas")}. ${ssrInterpolate(unref(t)("store.footer.rights"))}</p></div></footer>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/Footer.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = Object.assign(_sfc_main$1, { __name: "StoreFooter" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_StoreHeader = __nuxt_component_0;
      const _component_StoreFooter = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen flex-col bg-white" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_StoreHeader, null, null, _parent));
      _push(`<main class="flex-1">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main>`);
      _push(ssrRenderComponent(_component_StoreFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default-B0nE0Q3G.mjs.map

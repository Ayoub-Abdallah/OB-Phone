import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { a as useI18n, c as useRoute, f as useRouter, e as useFetch, h as createError, b as useSeoMeta, u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './QuantityStepper-LPoqIB6O.mjs';
import __nuxt_component_3 from './ProductCard-MWrBbI11.mjs';
import { defineComponent, withAsyncContext, computed, ref, watchEffect, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderStyle, ssrRenderList, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useCartStore } from './cart-BJP3puJb.mjs';
import { u as useToast } from './useToast-isk-SqHT.mjs';
import { u as useShopPrice, t as tileClassFor } from './useShop-CuvKZEiL.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import '../nitro/nitro.mjs';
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
import 'vue-router';
import 'drizzle-orm/d1';
import 'drizzle-orm/sqlite-proxy';
import 'drizzle-orm/sqlite-core';
import '@iconify/utils';
import 'consola';
import 'pinia';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute();
    useRouter();
    useToast();
    useCartStore();
    const { formatPrice, config } = useShopPrice();
    const slug = route.params.slug;
    const { data, error } = ([__temp, __restore] = withAsyncContext(() => useFetch(`/api/shop/products/${slug}`, {
      key: `product-${slug}`
    }, "$KKiCPEVKqT")), __temp = await __temp, __restore(), __temp);
    if (error.value || !data.value) {
      throw createError({ statusCode: 404, message: "Product not found", fatal: true });
    }
    const product = computed(() => data.value.product);
    const related = computed(() => data.value.related);
    const activeImage = ref(0);
    const zooming = ref(false);
    const zoomOrigin = ref("50% 50%");
    ref();
    const galleryVisible = ref(false);
    const selectedVariantId = ref(null);
    const selectedVariant = computed(
      () => product.value.variants.find((v) => v.id === selectedVariantId.value) || null
    );
    watchEffect(() => {
      if (product.value.variants.length > 0 && !selectedVariantId.value) {
        const first = product.value.variants.find((v) => v.inStock) || product.value.variants[0];
        selectedVariantId.value = first?.id || null;
      }
    });
    const displayPrice = computed(
      () => selectedVariant.value ? selectedVariant.value.price : product.value.price
    );
    const availableStock = computed(
      () => selectedVariant.value ? selectedVariant.value.stockQuantity : product.value.stockQuantity
    );
    const inStock = computed(() => availableStock.value > 0);
    const quantity = ref(1);
    watch(selectedVariantId, () => quantity.value = 1);
    const copied = ref(false);
    const availableTabs = computed(() => {
      const tabs = [];
      if (product.value.description) tabs.push("description");
      if (product.value.specs.length) tabs.push("specs");
      if (product.value.documents.length) tabs.push("documents");
      return tabs;
    });
    const activeTab = ref("description");
    watchEffect(() => {
      if (!availableTabs.value.includes(activeTab.value) && availableTabs.value[0]) {
        activeTab.value = availableTabs.value[0];
      }
    });
    function fileSize(bytes) {
      if (!bytes) return "";
      return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
    }
    const pageUrl = computed(() => {
      const base = config.value?.siteUrl?.replace(/\/$/, "") || "";
      return `${base}/product/${product.value.slug}`;
    });
    const ogImage = computed(() => {
      const img = product.value.images[0]?.url;
      if (!img) return void 0;
      const base = config.value?.siteUrl?.replace(/\/$/, "") || "";
      return img.startsWith("http") ? img : `${base}${img}`;
    });
    useSeoMeta({
      title: () => product.value.name,
      description: () => product.value.description?.slice(0, 160) || t("store.product.metaDescription", { name: product.value.name }),
      ogTitle: () => product.value.name,
      ogDescription: () => product.value.description?.slice(0, 160) || void 0,
      ogType: "website",
      ogUrl: () => pageUrl.value,
      ogImage: () => ogImage.value,
      twitterCard: "summary_large_image"
    });
    useHead({
      link: [{ rel: "canonical", href: pageUrl.value }],
      script: [
        {
          type: "application/ld+json",
          innerHTML: computed(
            () => JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: product.value.name,
              image: ogImage.value ? [ogImage.value] : void 0,
              description: product.value.description || void 0,
              brand: product.value.brand ? { "@type": "Brand", name: product.value.brand } : void 0,
              offers: {
                "@type": "Offer",
                price: displayPrice.value,
                priceCurrency: config.value?.currency || "DZD",
                availability: inStock.value ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                url: pageUrl.value
              }
            })
          )
        }
      ]
    });
    const tile = computed(() => tileClassFor(product.value.id));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_Icon = __nuxt_component_0$1;
      const _component_StoreQuantityStepper = __nuxt_component_2;
      const _component_StoreProductCard = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-7xl px-4 py-8 font-store sm:px-6" }, _attrs))} data-v-ae4cf64c><nav class="mb-6 flex items-center gap-1.5 text-xs text-gray-400"${ssrRenderAttr("aria-label", unref(t)("store.breadcrumb"))} data-v-ae4cf64c>`);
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
      if (unref(product).category) {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-right",
          class: "h-3 w-3 rtl:rotate-180"
        }, null, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: `/category/${unref(product).category.slug}`,
          class: "hover:text-cobalt-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(product).category.name)}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(product).category.name), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-right",
        class: "h-3 w-3 rtl:rotate-180"
      }, null, _parent));
      _push(`<span class="truncate text-gray-600" data-v-ae4cf64c>${ssrInterpolate(unref(product).name)}</span></nav><div class="grid gap-10 lg:grid-cols-2" data-v-ae4cf64c><div data-v-ae4cf64c><div class="${ssrRenderClass([unref(tile), "relative flex aspect-square cursor-zoom-in items-center justify-center overflow-hidden rounded-4xl p-8"])}" data-v-ae4cf64c>`);
      if (unref(product).images[unref(activeImage)]) {
        _push(`<img${ssrRenderAttr("src", unref(product).images[unref(activeImage)].url)}${ssrRenderAttr("alt", unref(product).images[unref(activeImage)].alt || unref(product).name)} class="h-full w-full object-contain transition-transform duration-200" style="${ssrRenderStyle(unref(zooming) ? { transform: "scale(1.8)", transformOrigin: unref(zoomOrigin) } : {})}" fetchpriority="high" data-v-ae4cf64c>`);
      } else {
        _push(`<div class="flex flex-col items-center gap-3 text-gray-400" data-v-ae4cf64c>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:smartphone",
          class: "h-16 w-16"
        }, null, _parent));
        _push(`<span class="text-sm" data-v-ae4cf64c>${ssrInterpolate(unref(t)("store.product.noImage"))}</span></div>`);
      }
      _push(`</div>`);
      if (unref(product).images.length > 1) {
        _push(`<div class="mt-3 flex gap-2 overflow-x-auto pb-1" data-v-ae4cf64c><!--[-->`);
        ssrRenderList(unref(product).images, (img, i) => {
          _push(`<button type="button" class="${ssrRenderClass([i === unref(activeImage) ? "border-cobalt-500" : "border-transparent hover:border-gray-200", "h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-gray-50 p-1 transition-colors"])}"${ssrRenderAttr("aria-label", `${unref(t)("store.product.viewImage")} ${i + 1}`)}${ssrRenderAttr("aria-pressed", i === unref(activeImage))} data-v-ae4cf64c>`);
          if (unref(galleryVisible) || i === 0) {
            _push(`<img${ssrRenderAttr("src", img.url)}${ssrRenderAttr("alt", img.alt || "")} loading="lazy" decoding="async" class="h-full w-full object-contain" data-v-ae4cf64c>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div data-v-ae4cf64c>`);
      if (unref(product).brand) {
        _push(`<p class="text-sm font-medium uppercase tracking-wide text-gray-400" data-v-ae4cf64c>${ssrInterpolate(unref(product).brand)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="mt-1 flex items-start justify-between gap-3" data-v-ae4cf64c><h1 class="font-display text-3xl font-bold leading-tight tracking-tight text-ink" data-v-ae4cf64c>${ssrInterpolate(unref(product).name)}</h1><button type="button" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-colors hover:border-cobalt-300 hover:text-cobalt-600"${ssrRenderAttr("title", unref(t)("store.product.share"))}${ssrRenderAttr("aria-label", unref(t)("store.product.share"))} data-v-ae4cf64c>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(copied) ? "lucide:check" : "lucide:share-2",
        class: "h-4.5 w-4.5"
      }, null, _parent));
      _push(`</button></div><div class="mt-4 flex items-baseline gap-3" data-v-ae4cf64c><p class="font-display text-3xl font-bold text-ink" data-v-ae4cf64c>${ssrInterpolate(unref(formatPrice)(unref(displayPrice)))}</p><span class="${ssrRenderClass([unref(inStock) ? "bg-success-muted text-success" : "bg-gray-100 text-gray-500", "rounded-full px-2.5 py-1 text-xs font-semibold"])}" data-v-ae4cf64c>${ssrInterpolate(unref(inStock) ? unref(availableStock) <= 3 ? unref(t)("store.product.lowStock", { count: unref(availableStock) }) : unref(t)("store.product.inStock") : unref(t)("store.product.outOfStock"))}</span></div>`);
      if (unref(product).variants.length) {
        _push(`<fieldset class="mt-6" data-v-ae4cf64c><legend class="mb-2 text-sm font-semibold text-ink" data-v-ae4cf64c>${ssrInterpolate(unref(t)("store.product.variant"))}</legend><div class="flex flex-wrap gap-2" data-v-ae4cf64c><!--[-->`);
        ssrRenderList(unref(product).variants, (variant) => {
          _push(`<button type="button" class="${ssrRenderClass([[
            unref(selectedVariantId) === variant.id ? "border-ink bg-ink text-white" : "border-gray-200 text-gray-700 hover:border-gray-400",
            !variant.inStock ? "opacity-40 line-through" : ""
          ], "rounded-full border px-4 py-2 text-sm font-medium transition-all"])}"${ssrRenderAttr("aria-pressed", unref(selectedVariantId) === variant.id)}${ssrIncludeBooleanAttr(!variant.inStock) ? " disabled" : ""} data-v-ae4cf64c>${ssrInterpolate(variant.name)} `);
          if (variant.price !== unref(product).price) {
            _push(`<span class="text-xs opacity-70" data-v-ae4cf64c> · ${ssrInterpolate(unref(formatPrice)(variant.price))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div></fieldset>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="mt-8 flex flex-wrap items-center gap-3" data-v-ae4cf64c>`);
      _push(ssrRenderComponent(_component_StoreQuantityStepper, {
        modelValue: unref(quantity),
        "onUpdate:modelValue": ($event) => isRef(quantity) ? quantity.value = $event : null,
        max: Math.min(unref(availableStock), 99)
      }, null, _parent));
      _push(`<button type="button" class="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-all hover:bg-cobalt-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:min-w-44"${ssrIncludeBooleanAttr(!unref(inStock)) ? " disabled" : ""} data-v-ae4cf64c>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:shopping-bag",
        class: "h-4.5 w-4.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("store.product.addToCart"))}</button><button type="button" class="flex h-11 items-center justify-center rounded-full border-2 border-ink px-6 text-sm font-semibold text-ink transition-all hover:border-cobalt-600 hover:text-cobalt-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"${ssrIncludeBooleanAttr(!unref(inStock)) ? " disabled" : ""} data-v-ae4cf64c>${ssrInterpolate(unref(t)("store.product.buyNow"))}</button></div>`);
      if (unref(availableTabs).length) {
        _push(`<div class="mt-10" data-v-ae4cf64c><div class="flex gap-1 border-b border-gray-100" role="tablist" data-v-ae4cf64c><!--[-->`);
        ssrRenderList(unref(availableTabs), (tab) => {
          _push(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", unref(activeTab) === tab)} class="${ssrRenderClass([unref(activeTab) === tab ? "text-ink" : "text-gray-400 hover:text-gray-600", "relative px-4 py-2.5 text-sm font-medium transition-colors"])}" data-v-ae4cf64c>${ssrInterpolate(unref(t)(`store.product.tabs.${tab}`))} `);
          if (unref(activeTab) === tab) {
            _push(`<span class="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-cobalt-600" data-v-ae4cf64c></span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div><div class="pt-5" data-v-ae4cf64c>`);
        if (unref(activeTab) === "description") {
          _push(`<div class="max-w-prose whitespace-pre-line text-sm leading-relaxed text-gray-600" data-v-ae4cf64c>${ssrInterpolate(unref(product).description)}</div>`);
        } else if (unref(activeTab) === "specs") {
          _push(`<dl class="grid gap-x-8 gap-y-3 sm:grid-cols-2" data-v-ae4cf64c><!--[-->`);
          ssrRenderList(unref(product).specs, (spec) => {
            _push(`<div class="flex items-baseline justify-between gap-4 border-b border-gray-50 pb-2" data-v-ae4cf64c><dt class="text-sm text-gray-500" data-v-ae4cf64c>${ssrInterpolate(spec.key)}</dt><dd class="text-sm font-medium text-ink ltr:text-right rtl:text-left" data-v-ae4cf64c>${ssrInterpolate(spec.value)}</dd></div>`);
          });
          _push(`<!--]--></dl>`);
        } else if (unref(activeTab) === "documents") {
          _push(`<ul class="space-y-2" data-v-ae4cf64c><!--[-->`);
          ssrRenderList(unref(product).documents, (doc) => {
            _push(`<li data-v-ae4cf64c><a${ssrRenderAttr("href", doc.url)} target="_blank" rel="noopener" download class="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/60 px-4 py-3 transition-colors hover:border-cobalt-200 hover:bg-cobalt-50/40" data-v-ae4cf64c>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:file-down",
              class: "h-5 w-5 shrink-0 text-cobalt-600"
            }, null, _parent));
            _push(`<span class="min-w-0 flex-1 truncate text-sm font-medium text-ink" data-v-ae4cf64c>${ssrInterpolate(doc.filename)}</span><span class="shrink-0 text-xs text-gray-400" data-v-ae4cf64c>${ssrInterpolate(fileSize(doc.size))}</span></a></li>`);
          });
          _push(`<!--]--></ul>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (unref(related).length) {
        _push(`<section class="mt-16" data-v-ae4cf64c><h2 class="mb-5 font-display text-xl font-bold tracking-tight text-ink" data-v-ae4cf64c>${ssrInterpolate(unref(t)("store.product.recommended"))}</h2><div class="scrollbar-none -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" data-v-ae4cf64c><!--[-->`);
        ssrRenderList(unref(related), (item) => {
          _push(`<div class="w-40 shrink-0 snap-start sm:w-52" data-v-ae4cf64c>`);
          _push(ssrRenderComponent(_component_StoreProductCard, { product: item }, null, _parent));
          _push(`</div>`);
        });
        _push(`<!--]--></div></section>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/product/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _slug_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ae4cf64c"]]);

export { _slug_ as default };
//# sourceMappingURL=_slug_-MjtIRE1d.mjs.map

import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { a as useI18n, c as useRoute, e as useFetch, h as createError, b as useSeoMeta, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './Catalog-CLHcKS4T.mjs';
import { defineComponent, computed, withAsyncContext, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './ProductCard-MWrBbI11.mjs';
import './cart-BJP3puJb.mjs';
import './useShop-CuvKZEiL.mjs';
import './useToast-isk-SqHT.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute();
    const slug = computed(() => route.params.slug);
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/shop/products", {
      key: () => `category-head-${slug.value}`,
      query: computed(() => ({ category: slug.value, perPage: 1 }))
    }, "$pGRJobEdpz")), __temp = await __temp, __restore(), __temp);
    if (!data.value?.category) {
      throw createError({ statusCode: 404, message: "Category not found", fatal: true });
    }
    const category = computed(() => data.value?.category);
    useSeoMeta({
      title: () => category.value?.name || t("store.shop.title"),
      description: () => category.value?.description || t("store.category.metaDescription", { name: category.value?.name || "" })
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_Icon = __nuxt_component_0$1;
      const _component_StoreCatalog = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="border-b border-gray-100 bg-gray-50/60"><div class="mx-auto max-w-7xl px-4 py-8 font-store sm:px-6"><nav class="mb-2 flex items-center gap-1.5 text-xs text-gray-400"${ssrRenderAttr("aria-label", unref(t)("store.breadcrumb"))}>`);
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
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-right",
        class: "h-3 w-3 rtl:rotate-180"
      }, null, _parent));
      _push(`<span class="text-gray-600">${ssrInterpolate(unref(category)?.name)}</span></nav><h1 class="font-display text-3xl font-bold tracking-tight text-ink">${ssrInterpolate(unref(category)?.name)}</h1>`);
      if (unref(category)?.description) {
        _push(`<p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(category).description)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      _push(ssrRenderComponent(_component_StoreCatalog, { "fixed-category": unref(slug) }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/category/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-DHC0WENx.mjs.map

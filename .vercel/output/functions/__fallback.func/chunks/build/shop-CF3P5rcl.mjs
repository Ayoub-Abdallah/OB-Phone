import { _ as __nuxt_component_2 } from './Catalog-CLHcKS4T.mjs';
import { defineComponent, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { a as useI18n, c as useRoute, b as useSeoMeta } from './server.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './ProductCard-MWrBbI11.mjs';
import './nuxt-link-CKeP9Dwu.mjs';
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
import './cart-BJP3puJb.mjs';
import 'pinia';
import './useShop-CuvKZEiL.mjs';
import './useToast-isk-SqHT.mjs';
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
  __name: "shop",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const route = useRoute();
    useSeoMeta({
      title: () => route.query.q ? `${route.query.q} · ${t("store.shop.title")}` : t("store.shop.title"),
      description: () => t("store.shop.metaDescription")
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_StoreCatalog = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="border-b border-gray-100 bg-gray-50/60"><div class="mx-auto max-w-7xl px-4 py-8 font-store sm:px-6"><h1 class="font-display text-3xl font-bold tracking-tight text-ink">${ssrInterpolate(unref(t)("store.shop.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("store.shop.subtitle"))}</p></div></div>`);
      _push(ssrRenderComponent(_component_StoreCatalog, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/shop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=shop-CF3P5rcl.mjs.map

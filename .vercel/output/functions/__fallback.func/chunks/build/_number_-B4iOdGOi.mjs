import { a as useI18n, c as useRoute, e as useFetch, h as createError, b as useSeoMeta, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { defineComponent, withAsyncContext, unref, mergeProps, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { u as useShopPrice } from './useShop-CuvKZEiL.mjs';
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
  __name: "[number]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute();
    const { formatPrice } = useShopPrice();
    const number = route.params.number;
    const { data: order, error } = ([__temp, __restore] = withAsyncContext(() => useFetch(`/api/shop/orders/${number}`, {
      key: `order-${number}`
    }, "$WNob09ohPO")), __temp = await __temp, __restore(), __temp);
    if (error.value || !order.value) {
      throw createError({ statusCode: 404, message: "Order not found", fatal: true });
    }
    useSeoMeta({
      title: () => `${t("store.order.title")} ${number}`,
      robots: "noindex"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_NuxtLink = __nuxt_component_0;
      if (unref(order)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-2xl px-4 py-12 font-store sm:px-6" }, _attrs))}><div class="flex flex-col items-center text-center"><div class="flex h-16 w-16 items-center justify-center rounded-full bg-success-muted">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:check",
          class: "h-8 w-8 text-success"
        }, null, _parent));
        _push(`</div><h1 class="mt-4 font-display text-2xl font-bold tracking-tight text-ink">${ssrInterpolate(unref(t)("store.order.thanks", { name: unref(order).customerName }))}</h1><p class="mt-2 max-w-md text-sm leading-relaxed text-gray-500">${ssrInterpolate(unref(t)("store.order.confirmation"))}</p><p class="mt-4 rounded-full bg-gray-50 px-4 py-2 font-mono text-sm font-semibold text-ink">${ssrInterpolate(unref(order).orderNumber)}</p></div><div class="mt-10 overflow-hidden rounded-3xl border border-gray-100"><table class="w-full text-sm"><thead><tr class="bg-gray-50/60 text-xs uppercase tracking-wide text-gray-500"><th class="px-4 py-3 font-medium ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("store.order.product"))}</th><th class="px-4 py-3 font-medium ltr:text-right rtl:text-left">${ssrInterpolate(unref(t)("store.order.qty"))}</th><th class="px-4 py-3 font-medium ltr:text-right rtl:text-left">${ssrInterpolate(unref(t)("store.order.subtotal"))}</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(unref(order).items, (item, i) => {
          _push(`<tr class="border-t border-gray-50"><td class="px-4 py-3 text-ink">${ssrInterpolate(item.productName)} `);
          if (item.variantName) {
            _push(`<span class="text-gray-400">· ${ssrInterpolate(item.variantName)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td><td class="px-4 py-3 ltr:text-right rtl:text-left">${ssrInterpolate(item.quantity)}</td><td class="px-4 py-3 font-medium ltr:text-right rtl:text-left">${ssrInterpolate(unref(formatPrice)(item.lineTotal))}</td></tr>`);
        });
        _push(`<!--]--></tbody><tfoot><tr class="border-t border-gray-100 bg-gray-50/60"><td colspan="2" class="px-4 py-3 font-semibold text-ink ltr:text-right rtl:text-left">${ssrInterpolate(unref(t)("store.cart.total"))}</td><td class="px-4 py-3 font-display font-bold text-ink ltr:text-right rtl:text-left">${ssrInterpolate(unref(formatPrice)(unref(order).totalAmount))}</td></tr></tfoot></table></div><div class="mt-8 flex justify-center">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop",
          class: "rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("store.cart.continue"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("store.cart.continue")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/order/[number].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_number_-B4iOdGOi.mjs.map

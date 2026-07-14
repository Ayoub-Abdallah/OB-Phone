import { a as useI18n, b as useSeoMeta, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { _ as __nuxt_component_2 } from './QuantityStepper-LPoqIB6O.mjs';
import { u as useShopPrice, t as tileClassFor } from './useShop-CuvKZEiL.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createBlock, openBlock, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { u as useCartStore } from './cart-BJP3puJb.mjs';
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
  __name: "cart",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const cart = useCartStore();
    const { formatPrice } = useShopPrice();
    useSeoMeta({
      title: () => t("store.cart.title"),
      robots: "noindex"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_StoreQuantityStepper = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-4xl px-4 py-10 font-store sm:px-6" }, _attrs))}><h1 class="font-display text-3xl font-bold tracking-tight text-ink">${ssrInterpolate(unref(t)("store.cart.title"))}</h1>`);
      if (unref(cart).isEmpty) {
        _push(`<div class="flex flex-col items-center gap-4 py-20 text-center"><div class="flex h-16 w-16 items-center justify-center rounded-full bg-gray-50">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:shopping-bag",
          class: "h-7 w-7 text-gray-300"
        }, null, _parent));
        _push(`</div><p class="font-display text-lg font-semibold text-ink">${ssrInterpolate(unref(t)("store.cart.emptyTitle"))}</p><p class="max-w-sm text-sm text-gray-500">${ssrInterpolate(unref(t)("store.cart.emptyDescription"))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop",
          class: "mt-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("store.cart.browse"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("store.cart.browse")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="mt-8 grid gap-10 lg:grid-cols-3"><ul class="space-y-4 lg:col-span-2"><!--[-->`);
        ssrRenderList(unref(cart).items, (item) => {
          _push(`<li class="flex gap-4 rounded-3xl border border-gray-100 p-4">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/product/${item.slug}`,
            class: ["flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl p-2", ("tileClassFor" in _ctx ? _ctx.tileClassFor : unref(tileClassFor))(item.productId)]
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                if (item.image) {
                  _push2(`<img${ssrRenderAttr("src", item.image)}${ssrRenderAttr("alt", item.name)} loading="lazy" class="h-full w-full object-contain"${_scopeId}>`);
                } else {
                  _push2(ssrRenderComponent(_component_Icon, {
                    name: "lucide:smartphone",
                    class: "h-7 w-7 text-gray-400"
                  }, null, _parent2, _scopeId));
                }
              } else {
                return [
                  item.image ? (openBlock(), createBlock("img", {
                    key: 0,
                    src: item.image,
                    alt: item.name,
                    loading: "lazy",
                    class: "h-full w-full object-contain"
                  }, null, 8, ["src", "alt"])) : (openBlock(), createBlock(_component_Icon, {
                    key: 1,
                    name: "lucide:smartphone",
                    class: "h-7 w-7 text-gray-400"
                  }))
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<div class="flex min-w-0 flex-1 flex-col"><div class="flex items-start justify-between gap-2"><div class="min-w-0">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/product/${item.slug}`,
            class: "line-clamp-1 text-sm font-medium text-ink hover:text-cobalt-600"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          if (item.variantName) {
            _push(`<p class="text-xs text-gray-500">${ssrInterpolate(item.variantName)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><button type="button" class="rounded-md p-1 text-gray-300 transition-colors hover:text-red-500"${ssrRenderAttr("aria-label", `${unref(t)("store.cart.remove")}: ${item.name}`)}>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</button></div><div class="mt-auto flex items-center justify-between pt-3">`);
          _push(ssrRenderComponent(_component_StoreQuantityStepper, {
            "model-value": item.quantity,
            max: Math.min(item.maxQuantity || 99, 99),
            "onUpdate:modelValue": (v) => unref(cart).setQuantity(item.productId, item.variantId, v)
          }, null, _parent));
          _push(`<p class="font-display text-sm font-semibold text-ink">${ssrInterpolate(unref(formatPrice)(item.price * item.quantity))}</p></div></div></li>`);
        });
        _push(`<!--]--></ul><aside class="h-fit rounded-3xl bg-gray-50 p-6"><h2 class="font-display text-lg font-semibold text-ink">${ssrInterpolate(unref(t)("store.cart.summary"))}</h2><dl class="mt-4 space-y-2 text-sm"><div class="flex justify-between text-gray-600"><dt>${ssrInterpolate(unref(t)("store.cart.itemCount", { count: unref(cart).count }))}</dt><dd>${ssrInterpolate(unref(formatPrice)(unref(cart).total))}</dd></div><div class="flex justify-between border-t border-gray-200 pt-3 text-base font-semibold text-ink"><dt>${ssrInterpolate(unref(t)("store.cart.total"))}</dt><dd class="font-display">${ssrInterpolate(unref(formatPrice)(unref(cart).total))}</dd></div></dl><p class="mt-2 text-xs text-gray-400">${ssrInterpolate(unref(t)("store.cart.paymentNote"))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/checkout",
          class: "mt-5 flex h-11 w-full items-center justify-center rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-cobalt-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("store.cart.checkout"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("store.cart.checkout")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop",
          class: "mt-2 flex h-11 w-full items-center justify-center rounded-full text-sm font-medium text-gray-600 transition-colors hover:text-ink"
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
        _push(`</aside></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=cart-aGvk5FNl.mjs.map

import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { a as useI18n, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, computed, mergeProps, withCtx, unref, createVNode, createBlock, createCommentVNode, openBlock, toDisplayString, withModifiers, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { u as useCartStore } from './cart-BJP3puJb.mjs';
import { u as useShopPrice, t as tileClassFor } from './useShop-CuvKZEiL.mjs';
import { u as useToast } from './useToast-isk-SqHT.mjs';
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
  __name: "ProductCard",
  __ssrInlineRender: true,
  props: {
    product: {},
    eager: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const { formatPrice } = useShopPrice();
    const cart = useCartStore();
    const toast = useToast();
    const tile = computed(() => tileClassFor(props.product.id));
    function addToCart() {
      if (!props.product.inStock) return;
      cart.add({
        productId: props.product.id,
        variantId: null,
        slug: props.product.slug,
        name: props.product.name,
        variantName: null,
        price: props.product.price,
        image: props.product.image?.url || null,
        maxQuantity: props.product.stockQuantity
      });
      toast.success(t("store.cart.added", { name: props.product.name }));
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_Icon = __nuxt_component_0$1;
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "group relative font-store" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/product/${__props.product.slug}`,
        class: "block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400 focus-visible:ring-offset-2 rounded-3xl"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="${ssrRenderClass([unref(tile), "relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl p-6 transition-shadow duration-300 group-hover:shadow-lg group-hover:shadow-gray-200/80"])}"${_scopeId}>`);
            if (__props.product.image) {
              _push2(`<img${ssrRenderAttr("src", __props.product.image.url)}${ssrRenderAttr("alt", __props.product.image.alt || __props.product.name)}${ssrRenderAttr("loading", __props.eager ? void 0 : "lazy")}${ssrRenderAttr("fetchpriority", __props.eager ? "high" : void 0)} decoding="async" class="${ssrRenderClass([!__props.product.inStock ? "opacity-50 saturate-50" : "", "h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05]"])}"${_scopeId}>`);
            } else {
              _push2(`<div class="flex flex-col items-center gap-2 text-gray-400"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:smartphone",
                class: "h-10 w-10"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            }
            if (!__props.product.inStock) {
              _push2(`<span class="absolute top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-600 ltr:left-3 rtl:right-3"${_scopeId}>${ssrInterpolate(unref(t)("store.product.outOfStock"))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.product.inStock) {
              _push2(`<button type="button" class="absolute bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white opacity-100 shadow-md transition-all duration-200 hover:bg-cobalt-600 active:scale-95 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 ltr:right-3 rtl:left-3"${ssrRenderAttr("aria-label", `${unref(t)("store.product.addToCart")}: ${__props.product.name}`)}${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:plus",
                class: "h-5 w-5"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="mt-3 px-1"${_scopeId}>`);
            if (__props.product.brand) {
              _push2(`<p class="text-xs font-medium uppercase tracking-wide text-gray-500"${_scopeId}>${ssrInterpolate(__props.product.brand)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<h3 class="mt-0.5 line-clamp-2 text-sm font-medium leading-snug text-ink"${_scopeId}>${ssrInterpolate(__props.product.name)}</h3><p class="mt-1 font-display text-base font-semibold text-ink"${_scopeId}>`);
            if (__props.product.priceFrom) {
              _push2(`<span class="text-xs font-normal text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("store.product.from"))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(` ${ssrInterpolate(unref(formatPrice)(__props.product.price))}</p></div>`);
          } else {
            return [
              createVNode("div", {
                class: ["relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl p-6 transition-shadow duration-300 group-hover:shadow-lg group-hover:shadow-gray-200/80", unref(tile)]
              }, [
                __props.product.image ? (openBlock(), createBlock("img", {
                  key: 0,
                  src: __props.product.image.url,
                  alt: __props.product.image.alt || __props.product.name,
                  loading: __props.eager ? void 0 : "lazy",
                  fetchpriority: __props.eager ? "high" : void 0,
                  decoding: "async",
                  class: ["h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05]", !__props.product.inStock ? "opacity-50 saturate-50" : ""]
                }, null, 10, ["src", "alt", "loading", "fetchpriority"])) : (openBlock(), createBlock("div", {
                  key: 1,
                  class: "flex flex-col items-center gap-2 text-gray-400"
                }, [
                  createVNode(_component_Icon, {
                    name: "lucide:smartphone",
                    class: "h-10 w-10"
                  })
                ])),
                !__props.product.inStock ? (openBlock(), createBlock("span", {
                  key: 2,
                  class: "absolute top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-600 ltr:left-3 rtl:right-3"
                }, toDisplayString(unref(t)("store.product.outOfStock")), 1)) : createCommentVNode("", true),
                __props.product.inStock ? (openBlock(), createBlock("button", {
                  key: 3,
                  type: "button",
                  class: "absolute bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white opacity-100 shadow-md transition-all duration-200 hover:bg-cobalt-600 active:scale-95 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 ltr:right-3 rtl:left-3",
                  "aria-label": `${unref(t)("store.product.addToCart")}: ${__props.product.name}`,
                  onClick: withModifiers(addToCart, ["prevent"])
                }, [
                  createVNode(_component_Icon, {
                    name: "lucide:plus",
                    class: "h-5 w-5"
                  })
                ], 8, ["aria-label"])) : createCommentVNode("", true)
              ], 2),
              createVNode("div", { class: "mt-3 px-1" }, [
                __props.product.brand ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "text-xs font-medium uppercase tracking-wide text-gray-500"
                }, toDisplayString(__props.product.brand), 1)) : createCommentVNode("", true),
                createVNode("h3", { class: "mt-0.5 line-clamp-2 text-sm font-medium leading-snug text-ink" }, toDisplayString(__props.product.name), 1),
                createVNode("p", { class: "mt-1 font-display text-base font-semibold text-ink" }, [
                  __props.product.priceFrom ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "text-xs font-normal text-gray-500"
                  }, toDisplayString(unref(t)("store.product.from")), 1)) : createCommentVNode("", true),
                  createTextVNode(" " + toDisplayString(unref(formatPrice)(__props.product.price)), 1)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</article>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/ProductCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_3 = Object.assign(_sfc_main, { __name: "StoreProductCard" });

export { __nuxt_component_3 as default };
//# sourceMappingURL=ProductCard-MWrBbI11.mjs.map

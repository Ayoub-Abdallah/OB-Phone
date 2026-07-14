import { a as useI18n, f as useRouter, b as useSeoMeta, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrIncludeBooleanAttr, ssrRenderList } from 'vue/server-renderer';
import { u as useCartStore } from './cart-BJP3puJb.mjs';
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
  __name: "checkout",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useRouter();
    const cart = useCartStore();
    const { formatPrice } = useShopPrice();
    const name = ref("");
    const phone = ref("");
    const note = ref("");
    const honeypot = ref("");
    const submitting = ref(false);
    const fieldErrors = ref({});
    const serverError = ref("");
    useSeoMeta({
      title: () => t("store.checkout.title"),
      robots: "noindex"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-4xl px-4 py-10 font-store sm:px-6" }, _attrs))}><h1 class="font-display text-3xl font-bold tracking-tight text-ink">${ssrInterpolate(unref(t)("store.checkout.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("store.checkout.subtitle"))}</p><div class="mt-8 grid gap-10 lg:grid-cols-3"><form class="space-y-5 lg:col-span-2" novalidate><div><label for="co-name" class="mb-1.5 block text-sm font-medium text-ink">${ssrInterpolate(unref(t)("store.checkout.name"))} <span class="text-red-500">*</span></label><input id="co-name"${ssrRenderAttr("value", unref(name))} type="text" name="name" autocomplete="name" required class="${ssrRenderClass([
        unref(fieldErrors).name ? "border-red-300 focus:border-red-400 focus:ring-red-100" : "border-gray-200 focus:border-cobalt-400 focus:ring-cobalt-100",
        "h-11 w-full rounded-xl border px-4 text-sm focus:outline-none focus:ring-2"
      ])}"${ssrRenderAttr("aria-invalid", !!unref(fieldErrors).name)}${ssrRenderAttr("aria-describedby", unref(fieldErrors).name ? "co-name-error" : void 0)}>`);
      if (unref(fieldErrors).name) {
        _push(`<p id="co-name-error" class="mt-1 text-xs text-red-600">${ssrInterpolate(unref(fieldErrors).name)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div><label for="co-phone" class="mb-1.5 block text-sm font-medium text-ink">${ssrInterpolate(unref(t)("store.checkout.phone"))} <span class="text-red-500">*</span></label><input id="co-phone"${ssrRenderAttr("value", unref(phone))} type="tel" name="phone" autocomplete="tel" required dir="ltr" placeholder="0555 12 34 56" class="${ssrRenderClass([
        unref(fieldErrors).phone ? "border-red-300 focus:border-red-400 focus:ring-red-100" : "border-gray-200 focus:border-cobalt-400 focus:ring-cobalt-100",
        "h-11 w-full rounded-xl border px-4 text-sm focus:outline-none focus:ring-2 ltr:text-left rtl:text-right"
      ])}"${ssrRenderAttr("aria-invalid", !!unref(fieldErrors).phone)}${ssrRenderAttr("aria-describedby", unref(fieldErrors).phone ? "co-phone-error" : "co-phone-help")}>`);
      if (unref(fieldErrors).phone) {
        _push(`<p id="co-phone-error" class="mt-1 text-xs text-red-600">${ssrInterpolate(unref(fieldErrors).phone)}</p>`);
      } else {
        _push(`<p id="co-phone-help" class="mt-1 text-xs text-gray-400">${ssrInterpolate(unref(t)("store.checkout.phoneHelp"))}</p>`);
      }
      _push(`</div><div><label for="co-note" class="mb-1.5 block text-sm font-medium text-ink">${ssrInterpolate(unref(t)("store.checkout.note"))} <span class="font-normal text-gray-400">(${ssrInterpolate(unref(t)("store.checkout.optional"))})</span></label><textarea id="co-note" name="note" rows="3" maxlength="500" class="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-cobalt-400 focus:outline-none focus:ring-2 focus:ring-cobalt-100"${ssrRenderAttr("placeholder", unref(t)("store.checkout.notePlaceholder"))}>${ssrInterpolate(unref(note))}</textarea></div><div class="absolute h-0 w-0 overflow-hidden" aria-hidden="true"><label for="co-website">Website</label><input id="co-website"${ssrRenderAttr("value", unref(honeypot))} type="text" name="website" tabindex="-1" autocomplete="off"></div>`);
      if (unref(serverError)) {
        _push(`<div class="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:alert-circle",
          class: "mt-0.5 h-4 w-4 shrink-0"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(serverError))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="submit" class="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-all hover:bg-cobalt-600 active:scale-[0.99] disabled:opacity-50 sm:w-auto sm:px-10"${ssrIncludeBooleanAttr(unref(submitting) || unref(cart).isEmpty) ? " disabled" : ""}>`);
      if (unref(submitting)) {
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-4 w-4 animate-spin"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` ${ssrInterpolate(unref(t)("store.checkout.placeOrder"))}</button><p class="text-xs text-gray-400">${ssrInterpolate(unref(t)("store.checkout.paymentNote"))}</p></form><aside class="h-fit rounded-3xl bg-gray-50 p-6"><h2 class="font-display text-lg font-semibold text-ink">${ssrInterpolate(unref(t)("store.checkout.yourOrder"))}</h2><ul class="mt-4 space-y-3"><!--[-->`);
      ssrRenderList(unref(cart).items, (item) => {
        _push(`<li class="flex items-center justify-between gap-3 text-sm"><span class="min-w-0 truncate text-gray-600">${ssrInterpolate(item.quantity)}× ${ssrInterpolate(item.name)} `);
        if (item.variantName) {
          _push(`<span class="text-gray-400">· ${ssrInterpolate(item.variantName)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</span><span class="shrink-0 font-medium text-ink">${ssrInterpolate(unref(formatPrice)(item.price * item.quantity))}</span></li>`);
      });
      _push(`<!--]--></ul><div class="mt-4 flex justify-between border-t border-gray-200 pt-3 text-base font-semibold text-ink"><span>${ssrInterpolate(unref(t)("store.cart.total"))}</span><span class="font-display">${ssrInterpolate(unref(formatPrice)(unref(cart).total))}</span></div></aside></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/checkout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=checkout-CaXZAphu.mjs.map

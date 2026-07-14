import { _ as __nuxt_component_2 } from './HeroBanner-4cCXDg4f.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { a as useI18n, _ as __nuxt_component_0$1, d as useNuxtApp, e as useFetch, b as useSeoMeta } from './server.mjs';
import { defineComponent, useSSRContext, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, ref, watch, defineAsyncComponent, h, withAsyncContext, resolveDirective, createVNode, createBlock, createCommentVNode, openBlock, hydrateOnVisible } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrRenderSlot, ssrRenderStyle, ssrGetDirectiveProps, ssrRenderList } from 'vue/server-renderer';
import { b0 as whatsappLink, b1 as formatPhone } from '../nitro/nitro.mjs';
import { a as useShopConfig, u as useShopPrice, t as tileClassFor } from './useShop-CuvKZEiL.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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

function defineLazyComponent(props, defineStrategy) {
  return (id, loader) => defineComponent({
    inheritAttrs: false,
    props,
    emits: ["hydrated"],
    setup(props2, ctx) {
      {
        const nuxtApp = useNuxtApp();
        nuxtApp.hook("app:rendered", ({ ssrContext }) => {
          ssrContext.modules.delete(id);
        });
      }
      const child = defineAsyncComponent({ loader });
      const comp = defineAsyncComponent({
        hydrate: defineStrategy(props2),
        loader: () => Promise.resolve(child)
      });
      const onVnodeMounted = () => {
        ctx.emit("hydrated");
      };
      return () => h(comp, mergeProps(ctx.attrs, { onVnodeMounted }), ctx.slots);
    }
  });
}
const createLazyVisibleComponent = defineLazyComponent(
  {
    hydrateOnVisible: {
      type: [Object, Boolean],
      required: false,
      default: true
    }
  },
  (props) => hydrateOnVisible(props.hydrateOnVisible === true ? void 0 : props.hydrateOnVisible)
);
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "RepairContact",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { config } = useShopConfig();
    const waHref = computed(
      () => whatsappLink(
        config.value?.storePhone,
        config.value?.phoneCountryCode || "+213",
        t("store.home.repairs.cta")
      )
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-wrap items-center gap-3" }, _attrs))}>`);
      if (unref(waHref)) {
        _push(`<a${ssrRenderAttr("href", unref(waHref))} target="_blank" rel="noopener" class="flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-all hover:brightness-95 active:scale-[0.98]">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:message-circle",
          class: "h-4.5 w-4.5"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(t)("store.home.repairs.cta"))}</a>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(config)?.storePhone) {
        _push(`<a${ssrRenderAttr("href", `tel:${unref(config).storePhone}`)} class="flex h-11 items-center gap-2 rounded-full border-2 border-gray-200 px-6 text-sm font-semibold text-ink transition-colors hover:border-cobalt-300 hover:text-cobalt-700" dir="ltr">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:phone",
          class: "h-4 w-4"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(formatPhone)(unref(config).storePhone) || unref(config).storePhone)}</a>`);
      } else if (!unref(waHref)) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop",
          class: "flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("store.home.heroCtaShop"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("store.home.heroCtaShop")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/RepairContact.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_4 = Object.assign(_sfc_main$3, { __name: "StoreRepairContact" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "CountUp",
  __ssrInlineRender: true,
  props: {
    value: {},
    duration: { default: 1400 },
    suffix: { default: "" }
  },
  setup(__props) {
    const props = __props;
    const display = ref(0);
    const el = ref();
    watch(
      () => props.value,
      (v) => {
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({
        ref_key: "el",
        ref: el
      }, _attrs))}>${ssrInterpolate(unref(display).toLocaleString())}${ssrInterpolate(__props.suffix)}</span>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/CountUp.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_5 = Object.assign(_sfc_main$2, { __name: "StoreCountUp" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "LocationMap",
  __ssrInlineRender: true,
  props: {
    lat: {},
    lng: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const el = ref();
    const visible = ref(false);
    const embedUrl = computed(() => {
      const d = 8e-3;
      const bbox = [props.lng - d, props.lat - d, props.lng + d, props.lat + d].join("%2C");
      return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${props.lat}%2C${props.lng}`;
    });
    const directionsUrl = computed(
      () => `https://www.google.com/maps/dir/?api=1&destination=${props.lat}%2C${props.lng}`
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "el",
        ref: el,
        class: "overflow-hidden rounded-4xl border border-gray-100 bg-gray-50"
      }, _attrs))}><div class="relative aspect-[16/9] w-full sm:aspect-[21/9]">`);
      if (unref(visible)) {
        _push(`<iframe${ssrRenderAttr("src", unref(embedUrl))} class="absolute inset-0 h-full w-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade"${ssrRenderAttr("title", unref(t)("store.location.mapTitle"))}></iframe>`);
      } else {
        _push(`<div class="absolute inset-0 flex items-center justify-center">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:map",
          class: "h-8 w-8 text-gray-300"
        }, null, _parent));
        _push(`</div>`);
      }
      _push(`</div><div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4"><p class="flex items-center gap-2 text-sm text-gray-600">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:map-pin",
        class: "h-4 w-4 shrink-0 text-cobalt-600"
      }, null, _parent));
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</p><a${ssrRenderAttr("href", unref(directionsUrl))} target="_blank" rel="noopener" class="flex h-10 items-center gap-2 rounded-full bg-cobalt-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:navigation",
        class: "h-4 w-4"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("store.location.directions"))}</a></div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/LocationMap.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_6 = Object.assign(_sfc_main$1, { __name: "StoreLocationMap" });
const __nuxt_component_3_lazy_visible = createLazyVisibleComponent("components/store/ProductCard.vue", () => import('./ProductCard-MWrBbI11.mjs').then((c) => c.default || c));
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const { formatPrice, config } = useShopPrice();
    const [{ data: home, pending }, { data: banner }, { data: stats }, { data: content }] = ([__temp, __restore] = withAsyncContext(() => Promise.all([
      useFetch("/api/shop/home", { key: "shop-home" }, "$QD8d9NkvSp"),
      useFetch("/api/shop/banner", { key: "shop-banner" }, "$36R8oiM1IC"),
      useFetch("/api/shop/stats", { key: "shop-stats" }, "$D3Tu_z7k5M"),
      useFetch("/api/shop/content", { key: "shop-content" }, "$Ip8pe3gf1m")
    ])), __temp = await __temp, __restore(), __temp);
    const bestSellers = computed(() => home.value?.bestSellers || []);
    const newArrivals = computed(() => home.value?.newArrivals || []);
    const categories = computed(() => home.value?.categories || []);
    const partners = computed(() => content.value?.partners || []);
    const testimonials = computed(() => content.value?.testimonials || []);
    const deals = computed(() => content.value?.deals || null);
    const bannerActive = computed(
      () => banner.value?.enabled && (banner.value?.slides?.length || 0) > 0
    );
    const heroProduct = computed(
      () => bestSellers.value.find((p) => p.image) || newArrivals.value.find((p) => p.image) || bestSellers.value[0] || null
    );
    useSeoMeta({
      description: () => config.value?.siteDescription || t("store.shop.metaDescription"),
      ogTitle: () => config.value?.siteTitle || config.value?.businessName || "Atlas",
      ogDescription: () => config.value?.siteDescription || t("store.shop.metaDescription")
    });
    const hasLocation = computed(
      () => config.value?.mapLat != null && config.value?.mapLng != null
    );
    const repairItems = [
      { icon: "lucide:monitor-smartphone", key: "screen" },
      { icon: "lucide:battery-charging", key: "battery" },
      { icon: "lucide:settings-2", key: "software" },
      { icon: "lucide:stethoscope", key: "diagnostics" }
    ];
    const statItems = computed(() => [
      { key: "products", value: stats.value?.products || 0 },
      { key: "repairs", value: stats.value?.repairs || 0 },
      { key: "clients", value: stats.value?.clients || 0 },
      { key: "orders", value: stats.value?.orders || 0 }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_StoreHeroBanner = __nuxt_component_2;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_Icon = __nuxt_component_0$1;
      const _component_LazyVisibleStoreProductCard = __nuxt_component_3_lazy_visible;
      const _component_StoreRepairContact = __nuxt_component_4;
      const _component_StoreCountUp = __nuxt_component_5;
      const _component_StoreLocationMap = __nuxt_component_6;
      const _directive_reveal = resolveDirective("reveal");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "font-store" }, _attrs))} data-v-c888c367>`);
      if (unref(bannerActive) && unref(banner)) {
        _push(ssrRenderComponent(_component_StoreHeroBanner, { banner: unref(banner) }, null, _parent));
      } else {
        _push(`<section class="relative overflow-hidden" data-v-c888c367><div class="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-6 lg:pt-16" data-v-c888c367><div class="max-w-xl" data-v-c888c367><h1 class="hero-headline font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl" data-v-c888c367>${ssrInterpolate(unref(t)("store.home.heroTitle"))}</h1><p class="hero-reveal mt-5 max-w-md text-base leading-relaxed text-gray-600" style="${ssrRenderStyle({ "--d": "120ms" })}" data-v-c888c367>${ssrInterpolate(unref(t)("store.home.heroSubtitle"))}</p><div class="hero-reveal mt-8 flex flex-wrap items-center gap-3" style="${ssrRenderStyle({ "--d": "240ms" })}" data-v-c888c367>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop",
          class: "flex h-12 items-center gap-2 rounded-full bg-cobalt-600 px-7 text-sm font-semibold text-white transition-all hover:bg-cobalt-700 active:scale-[0.98]"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("store.home.heroCtaShop"))} `);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-right",
                class: "h-4 w-4 rtl:rotate-180"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("store.home.heroCtaShop")) + " ", 1),
                createVNode(_component_Icon, {
                  name: "lucide:arrow-right",
                  class: "h-4 w-4 rtl:rotate-180"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<a href="#repairs" class="flex h-12 items-center rounded-full border-2 border-gray-200 px-7 text-sm font-semibold text-ink transition-colors hover:border-cobalt-300 hover:text-cobalt-700" data-v-c888c367>${ssrInterpolate(unref(t)("store.home.heroCtaRepairs"))}</a></div></div><div class="relative" data-v-c888c367>`);
        if (unref(heroProduct)) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/product/${unref(heroProduct).slug}`,
            class: ["hero-stage relative mx-auto flex aspect-square w-full max-w-md items-center justify-center rounded-4xl p-10 lg:max-w-lg", ("tileClassFor" in _ctx ? _ctx.tileClassFor : unref(tileClassFor))(unref(heroProduct).id)]
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                if (unref(heroProduct).image) {
                  _push2(`<img${ssrRenderAttr("src", unref(heroProduct).image.url)}${ssrRenderAttr("alt", unref(heroProduct).image.alt || unref(heroProduct).name)} class="h-full w-full object-contain drop-shadow-xl" fetchpriority="high" data-v-c888c367${_scopeId}>`);
                } else {
                  _push2(ssrRenderComponent(_component_Icon, {
                    name: "lucide:smartphone",
                    class: "h-24 w-24 text-gray-400"
                  }, null, _parent2, _scopeId));
                }
                _push2(`<span class="hero-chip absolute top-8 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-ink shadow-md ltr:left-6 rtl:right-6" style="${ssrRenderStyle({ "--d": "550ms" })}" data-v-c888c367${_scopeId}>${ssrInterpolate(unref(heroProduct).name)}</span><span class="hero-chip absolute bottom-20 rounded-full bg-cobalt-700 px-4 py-2 font-display text-sm font-bold text-white shadow-md ltr:right-6 rtl:left-6" style="${ssrRenderStyle({ "--d": "700ms" })}" data-v-c888c367${_scopeId}>${ssrInterpolate(unref(formatPrice)(unref(heroProduct).price))}</span>`);
                if (unref(heroProduct).inStock) {
                  _push2(`<span class="hero-chip absolute bottom-8 flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-success shadow-md ltr:left-10 rtl:right-10" style="${ssrRenderStyle({ "--d": "850ms" })}" data-v-c888c367${_scopeId}><span class="h-1.5 w-1.5 rounded-full bg-success" data-v-c888c367${_scopeId}></span> ${ssrInterpolate(unref(t)("store.home.stockChip"))}</span>`);
                } else {
                  _push2(`<!---->`);
                }
              } else {
                return [
                  unref(heroProduct).image ? (openBlock(), createBlock("img", {
                    key: 0,
                    src: unref(heroProduct).image.url,
                    alt: unref(heroProduct).image.alt || unref(heroProduct).name,
                    class: "h-full w-full object-contain drop-shadow-xl",
                    fetchpriority: "high"
                  }, null, 8, ["src", "alt"])) : (openBlock(), createBlock(_component_Icon, {
                    key: 1,
                    name: "lucide:smartphone",
                    class: "h-24 w-24 text-gray-400"
                  })),
                  createVNode("span", {
                    class: "hero-chip absolute top-8 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-ink shadow-md ltr:left-6 rtl:right-6",
                    style: { "--d": "550ms" }
                  }, toDisplayString(unref(heroProduct).name), 1),
                  createVNode("span", {
                    class: "hero-chip absolute bottom-20 rounded-full bg-cobalt-700 px-4 py-2 font-display text-sm font-bold text-white shadow-md ltr:right-6 rtl:left-6",
                    style: { "--d": "700ms" }
                  }, toDisplayString(unref(formatPrice)(unref(heroProduct).price)), 1),
                  unref(heroProduct).inStock ? (openBlock(), createBlock("span", {
                    key: 2,
                    class: "hero-chip absolute bottom-8 flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-success shadow-md ltr:left-10 rtl:right-10",
                    style: { "--d": "850ms" }
                  }, [
                    createVNode("span", { class: "h-1.5 w-1.5 rounded-full bg-success" }),
                    createTextVNode(" " + toDisplayString(unref(t)("store.home.stockChip")), 1)
                  ])) : createCommentVNode("", true)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else if (unref(pending)) {
          _push(`<div class="mx-auto aspect-square w-full max-w-md animate-pulse rounded-4xl bg-gray-100 lg:max-w-lg" data-v-c888c367></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></section>`);
      }
      if (unref(categories).length) {
        _push(`<section class="mx-auto max-w-7xl px-4 py-14 sm:px-6" data-v-c888c367><div${ssrRenderAttrs(mergeProps({ class: "mb-6 flex items-baseline justify-between" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c888c367><h2 class="font-display text-2xl font-bold tracking-tight text-ink" data-v-c888c367>${ssrInterpolate(unref(t)("store.home.categories"))}</h2>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop",
          class: "text-sm font-medium text-cobalt-600 hover:text-cobalt-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("store.home.viewAll"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("store.home.viewAll")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" data-v-c888c367><!--[-->`);
        ssrRenderList(unref(categories), (cat, i) => {
          _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
            key: cat.id,
            to: `/category/${cat.slug}`,
            class: ["group rounded-3xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cobalt-100/60", ("tileClassFor" in _ctx ? _ctx.tileClassFor : unref(tileClassFor))(cat.id)]
          }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)), {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<p class="font-display text-sm font-semibold text-ink group-hover:text-cobalt-700" data-v-c888c367${_scopeId}>${ssrInterpolate(cat.name)}</p><p class="mt-1 text-xs text-gray-600" data-v-c888c367${_scopeId}>${ssrInterpolate(unref(t)("store.home.categoryCount", { count: cat.count }))}</p>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:arrow-right",
                  class: "mt-4 h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-cobalt-600 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode("p", { class: "font-display text-sm font-semibold text-ink group-hover:text-cobalt-700" }, toDisplayString(cat.name), 1),
                  createVNode("p", { class: "mt-1 text-xs text-gray-600" }, toDisplayString(unref(t)("store.home.categoryCount", { count: cat.count })), 1),
                  createVNode(_component_Icon, {
                    name: "lucide:arrow-right",
                    class: "mt-4 h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-cobalt-600 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  })
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div></section>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(bestSellers).length) {
        _push(`<section class="border-y border-gray-100 bg-gray-50/50" data-v-c888c367><div class="mx-auto max-w-7xl px-4 py-14 sm:px-6" data-v-c888c367><div${ssrRenderAttrs(mergeProps({ class: "mb-6 flex items-baseline justify-between" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c888c367><h2 class="font-display text-2xl font-bold tracking-tight text-ink" data-v-c888c367>${ssrInterpolate(unref(t)("store.home.bestSellers"))}</h2>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop",
          class: "text-sm font-medium text-cobalt-600 hover:text-cobalt-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("store.home.viewAll"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("store.home.viewAll")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4" data-v-c888c367><!--[-->`);
        ssrRenderList(unref(bestSellers).slice(0, 8), (item, i) => {
          _push(`<div${ssrRenderAttrs(mergeProps({
            key: item.id
          }, ssrGetDirectiveProps(_ctx, _directive_reveal, i % 4 * 70)))} data-v-c888c367>`);
          _push(ssrRenderComponent(_component_LazyVisibleStoreProductCard, {
            "hydrate-on-visible": "",
            product: item
          }, null, _parent));
          _push(`</div>`);
        });
        _push(`<!--]--></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<section id="repairs" class="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6" data-v-c888c367><div class="grid items-center gap-10 lg:grid-cols-2" data-v-c888c367><div${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal))} data-v-c888c367><h2 class="font-display text-3xl font-bold tracking-tight text-ink" data-v-c888c367>${ssrInterpolate(unref(t)("store.home.repairs.title"))}</h2><p class="mt-3 max-w-md text-base leading-relaxed text-gray-600" data-v-c888c367>${ssrInterpolate(unref(t)("store.home.repairs.subtitle"))}</p>`);
      _push(ssrRenderComponent(_component_StoreRepairContact, { class: "mt-7" }, null, _parent));
      _push(`</div><div class="grid gap-4 sm:grid-cols-2" data-v-c888c367><!--[-->`);
      ssrRenderList(repairItems, (item, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: item.key,
          class: "rounded-3xl border border-gray-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 90)))} data-v-c888c367><div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-cobalt-50" data-v-c888c367>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: "h-5 w-5 text-cobalt-600"
        }, null, _parent));
        _push(`</div><p class="mt-3 font-display text-sm font-semibold text-ink" data-v-c888c367>${ssrInterpolate(unref(t)(`store.home.repairs.${item.key}`))}</p><p class="mt-1 text-xs leading-relaxed text-gray-500" data-v-c888c367>${ssrInterpolate(unref(t)(`store.home.repairs.${item.key}Desc`))}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="bg-ink" data-v-c888c367><div class="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-4" data-v-c888c367><!--[-->`);
      ssrRenderList(unref(statItems), (item, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: item.key,
          class: "text-center"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 80)))} data-v-c888c367><p class="font-display text-4xl font-bold text-gold-400" data-v-c888c367>`);
        _push(ssrRenderComponent(_component_StoreCountUp, {
          value: item.value,
          suffix: "+"
        }, null, _parent));
        _push(`</p><p class="mt-1.5 text-sm text-white/70" data-v-c888c367>${ssrInterpolate(unref(t)(`store.home.stats.${item.key}`))}</p></div>`);
      });
      _push(`<!--]--></div></section>`);
      if (unref(partners).length) {
        _push(`<section class="mx-auto max-w-7xl px-4 py-12 sm:px-6" data-v-c888c367><div${ssrRenderAttrs(mergeProps({ class: "flex flex-wrap items-center justify-center gap-x-12 gap-y-6" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c888c367><!--[-->`);
        ssrRenderList(unref(partners), (partner) => {
          _push(`<img${ssrRenderAttr("src", partner.imageUrl)}${ssrRenderAttr("alt", partner.name)} loading="lazy" class="h-9 w-auto opacity-60 grayscale transition-all hover:opacity-100 hover:grayscale-0" data-v-c888c367>`);
        });
        _push(`<!--]--></div></section>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(deals)) {
        _push(`<section class="mx-auto max-w-7xl px-4 py-6 sm:px-6" data-v-c888c367>`);
        _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
          to: unref(deals).url || "/shop",
          class: "group flex flex-col items-start justify-between gap-4 rounded-4xl bg-gradient-to-r from-cobalt-700 to-cobalt-900 p-8 sm:flex-row sm:items-center sm:p-10"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal)), {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div data-v-c888c367${_scopeId}><p class="font-display text-2xl font-bold text-white" data-v-c888c367${_scopeId}>${ssrInterpolate(unref(deals).title || unref(t)("store.home.dealsTitle"))}</p>`);
              if (unref(deals).text) {
                _push2(`<p class="mt-1.5 max-w-xl text-sm text-white/80" data-v-c888c367${_scopeId}>${ssrInterpolate(unref(deals).text)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><span class="flex h-11 shrink-0 items-center gap-2 rounded-full bg-gold-400 px-6 text-sm font-bold text-ink transition-transform group-hover:scale-105" data-v-c888c367${_scopeId}>${ssrInterpolate(unref(t)("store.home.dealsCta"))} `);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-right",
                class: "h-4 w-4 rtl:rotate-180"
              }, null, _parent2, _scopeId));
              _push2(`</span>`);
            } else {
              return [
                createVNode("div", null, [
                  createVNode("p", { class: "font-display text-2xl font-bold text-white" }, toDisplayString(unref(deals).title || unref(t)("store.home.dealsTitle")), 1),
                  unref(deals).text ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "mt-1.5 max-w-xl text-sm text-white/80"
                  }, toDisplayString(unref(deals).text), 1)) : createCommentVNode("", true)
                ]),
                createVNode("span", { class: "flex h-11 shrink-0 items-center gap-2 rounded-full bg-gold-400 px-6 text-sm font-bold text-ink transition-transform group-hover:scale-105" }, [
                  createTextVNode(toDisplayString(unref(t)("store.home.dealsCta")) + " ", 1),
                  createVNode(_component_Icon, {
                    name: "lucide:arrow-right",
                    class: "h-4 w-4 rtl:rotate-180"
                  })
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(newArrivals).length) {
        _push(`<section class="mx-auto max-w-7xl px-4 py-14 sm:px-6" data-v-c888c367><div${ssrRenderAttrs(mergeProps({ class: "mb-6 flex items-baseline justify-between" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c888c367><h2 class="font-display text-2xl font-bold tracking-tight text-ink" data-v-c888c367>${ssrInterpolate(unref(t)("store.home.newArrivals"))}</h2>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop?sort=new",
          class: "text-sm font-medium text-cobalt-600 hover:text-cobalt-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("store.home.viewAll"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("store.home.viewAll")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="scrollbar-none -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" data-v-c888c367><!--[-->`);
        ssrRenderList(unref(newArrivals), (item) => {
          _push(`<div class="w-40 shrink-0 snap-start sm:w-52" data-v-c888c367>`);
          _push(ssrRenderComponent(_component_LazyVisibleStoreProductCard, {
            "hydrate-on-visible": "",
            product: item
          }, null, _parent));
          _push(`</div>`);
        });
        _push(`<!--]--></div></section>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(testimonials).length) {
        _push(`<section class="border-t border-gray-100 bg-gray-50/50" data-v-c888c367><div class="mx-auto max-w-7xl px-4 py-14 sm:px-6" data-v-c888c367><h2${ssrRenderAttrs(mergeProps({ class: "mb-8 text-center font-display text-2xl font-bold tracking-tight text-ink" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c888c367>${ssrInterpolate(unref(t)("store.home.testimonialsTitle"))}</h2><div class="grid gap-5 md:grid-cols-3" data-v-c888c367><!--[-->`);
        ssrRenderList(unref(testimonials).slice(0, 3), (tm, i) => {
          _push(`<figure${ssrRenderAttrs(mergeProps({
            key: tm.name,
            class: "rounded-3xl border border-gray-100 bg-white p-6"
          }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 100)))} data-v-c888c367><div class="flex gap-0.5" role="img"${ssrRenderAttr("aria-label", `${tm.rating}/5`)} data-v-c888c367><!--[-->`);
          ssrRenderList(5, (star) => {
            _push(ssrRenderComponent(_component_Icon, {
              key: star,
              name: "lucide:star",
              class: ["h-4 w-4", star <= tm.rating ? "fill-gold-400 text-gold-400" : "text-gray-200"]
            }, null, _parent));
          });
          _push(`<!--]--></div><blockquote class="mt-3 text-sm leading-relaxed text-gray-600" data-v-c888c367> “${ssrInterpolate(tm.text)}” </blockquote><figcaption class="mt-4 text-sm font-semibold text-ink" data-v-c888c367>${ssrInterpolate(tm.name)}</figcaption></figure>`);
        });
        _push(`<!--]--></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(hasLocation)) {
        _push(`<section id="location" class="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6" data-v-c888c367><div${ssrRenderAttrs(mergeProps({ class: "mb-6" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c888c367><h2 class="font-display text-2xl font-bold tracking-tight text-ink" data-v-c888c367>${ssrInterpolate(unref(t)("store.location.title"))}</h2><p class="mt-1 text-sm text-gray-600" data-v-c888c367>${ssrInterpolate(unref(t)("store.location.subtitle"))}</p></div><div${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 100))} data-v-c888c367>`);
        _push(ssrRenderComponent(_component_StoreLocationMap, {
          lat: unref(config).mapLat,
          lng: unref(config).mapLng
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(config)?.storeAddress || unref(config)?.businessName)}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(config)?.storeAddress || unref(config)?.businessName), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></section>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<section class="mx-auto max-w-7xl px-4 py-16 sm:px-6" data-v-c888c367><div${ssrRenderAttrs(mergeProps({ class: "flex flex-col items-center gap-6 rounded-4xl bg-cobalt-800 px-6 py-14 text-center" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c888c367><h2 class="max-w-xl font-display text-3xl font-bold tracking-tight text-white" data-v-c888c367>${ssrInterpolate(unref(t)("store.home.ctaTitle"))}</h2><div class="flex flex-wrap items-center justify-center gap-3" data-v-c888c367>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "flex h-12 items-center gap-2 rounded-full bg-gold-400 px-7 text-sm font-bold text-ink transition-all hover:bg-gold-300 active:scale-[0.98]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("store.home.ctaButton"))} `);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:arrow-right",
              class: "h-4 w-4 rtl:rotate-180"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("store.home.ctaButton")) + " ", 1),
              createVNode(_component_Icon, {
                name: "lucide:arrow-right",
                class: "h-4 w-4 rtl:rotate-180"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(config)?.storePhone) {
        _push(`<a${ssrRenderAttr("href", `tel:${unref(config).storePhone}`)} class="flex h-12 items-center gap-2 rounded-full border-2 border-white/60 px-7 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10" dir="ltr" data-v-c888c367>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:phone",
          class: "h-4 w-4"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(config).storePhone)}</a>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c888c367"]]);

export { index as default };
//# sourceMappingURL=index-BbAdC2E3.mjs.map

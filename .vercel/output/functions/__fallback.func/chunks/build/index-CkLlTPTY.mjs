import { a as useI18n, g as useSettings, _ as __nuxt_component_0$1, m as __nuxt_component_2$1$1 } from './server.mjs';
import { _ as __nuxt_component_2$1 } from './Button-BMJ6Fmrr.mjs';
import { _ as __nuxt_component_0$2 } from './nuxt-link-CKeP9Dwu.mjs';
import { defineComponent, ref, watch, mergeProps, unref, withCtx, createVNode, toDisplayString, computed, createTextVNode, isRef, createBlock, createCommentVNode, openBlock, nextTick, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderComponent, ssrRenderClass, ssrRenderAttr, ssrLooseContain, ssrLooseEqual, ssrRenderStyle } from 'vue/server-renderer';
import { u as useToast } from './useToast-isk-SqHT.mjs';
import { _ as __nuxt_component_2$2 } from './Modal-BZU919_X.mjs';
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

const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "BrandingCard",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const toast = useToast();
    const { settings, refresh } = useSettings();
    const uploading = ref(false);
    const fileInput = ref();
    const faviconInput = ref();
    const uploadingFavicon = ref(false);
    const logoUrl = computed(() => settings.value?.logoUrl || "/branding/logo-small.webp");
    const faviconUrl = computed(() => settings.value?.faviconUrl || "/branding/favicon-32.png");
    const showName = ref(true);
    watch(
      () => settings.value?.showSiteName,
      (v) => {
        if (v !== void 0) showName.value = v;
      },
      { immediate: true }
    );
    const siteTitle = ref("");
    const siteDescription = ref("");
    watch(
      settings,
      (s) => {
        if (!s) return;
        siteTitle.value = s.siteTitle || "";
        siteDescription.value = s.siteDescription || "";
      },
      { immediate: true }
    );
    const savingText = ref(false);
    async function saveTitleAndDescription() {
      savingText.value = true;
      try {
        await $fetch("/api/settings", {
          method: "POST",
          body: {
            siteTitle: siteTitle.value.trim() || null,
            siteDescription: siteDescription.value.trim() || null
          }
        });
        await refresh();
        toast.success(t("settings.branding.textSaved"));
      } catch (e) {
        toast.error(e?.data?.message || t("settings.branding.saveFailed"));
      } finally {
        savingText.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiButton = __nuxt_component_2$1;
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm" }, _attrs))}><div class="flex items-center justify-between border-b border-gray-100 px-6 py-4"><h2 class="text-base font-semibold text-gray-900">${ssrInterpolate(unref(t)("settings.branding.title"))}</h2>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:badge-check",
        class: "h-4 w-4 text-gray-400"
      }, null, _parent));
      _push(`</div><div class="space-y-5 p-6"><div class="flex flex-wrap items-center gap-5"><div class="flex h-20 w-44 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 p-3"><img${ssrRenderAttr("src", unref(logoUrl))}${ssrRenderAttr("alt", unref(t)("settings.branding.logoAlt"))} class="max-h-full max-w-full object-contain"></div><div class="min-w-0 flex-1"><p class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("settings.branding.logo"))}</p><p class="mt-0.5 text-xs leading-relaxed text-gray-500">${ssrInterpolate(unref(t)("settings.branding.logoHelp"))}</p>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "outline",
        size: "sm",
        class: "mt-2.5",
        loading: unref(uploading),
        onClick: ($event) => unref(fileInput)?.click()
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:upload",
              class: "h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("settings.branding.upload"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:upload",
                class: "h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("settings.branding.upload")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" class="hidden"></div></div><div class="flex flex-wrap items-center gap-5"><div class="flex h-14 w-14 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 p-2"><img${ssrRenderAttr("src", unref(faviconUrl))}${ssrRenderAttr("alt", unref(t)("settings.branding.faviconAlt"))} class="h-8 w-8 object-contain"></div><div class="min-w-0 flex-1"><p class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("settings.branding.favicon"))}</p><p class="mt-0.5 text-xs leading-relaxed text-gray-500">${ssrInterpolate(unref(t)("settings.branding.faviconHelp"))}</p>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "outline",
        size: "sm",
        class: "mt-2",
        loading: unref(uploadingFavicon),
        onClick: ($event) => unref(faviconInput)?.click()
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:upload",
              class: "h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("settings.branding.faviconUpload"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:upload",
                class: "h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("settings.branding.faviconUpload")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml,image/x-icon" class="hidden"></div></div><div class="space-y-3 rounded-xl bg-gray-50 px-4 py-4"><div><label class="mb-1 block text-sm font-medium text-gray-900" for="br-title">${ssrInterpolate(unref(t)("settings.branding.siteTitle"))}</label><input id="br-title"${ssrRenderAttr("value", unref(siteTitle))} type="text" maxlength="70"${ssrRenderAttr("placeholder", unref(settings)?.businessName || "OB Phone")} class="h-9 w-full rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"><p class="mt-1 text-xs text-gray-500">${ssrInterpolate(unref(t)("settings.branding.siteTitleHelp"))}</p></div><div><label class="mb-1 block text-sm font-medium text-gray-900" for="br-desc">${ssrInterpolate(unref(t)("settings.branding.siteDescription"))}</label><textarea id="br-desc" rows="2" maxlength="180" class="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"${ssrRenderAttr("placeholder", unref(t)("settings.branding.siteDescriptionPlaceholder"))}>${ssrInterpolate(unref(siteDescription))}</textarea><p class="mt-1 text-xs text-gray-500">${ssrInterpolate(unref(t)("settings.branding.siteDescriptionHelp"))}</p></div><div class="flex justify-end">`);
      _push(ssrRenderComponent(_component_UiButton, {
        size: "sm",
        loading: unref(savingText),
        onClick: saveTitleAndDescription
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("settings.branding.saveText"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("settings.branding.saveText")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3"><div><p class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("settings.branding.showName"))}</p><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("settings.branding.showNameHelp"))}</p></div><button type="button" role="switch"${ssrRenderAttr("aria-checked", unref(showName))} class="${ssrRenderClass([unref(showName) ? "bg-primary-600" : "bg-gray-200", "relative h-6 w-11 shrink-0 rounded-full transition-colors"])}"><span class="${ssrRenderClass([unref(showName) ? "ltr:left-[22px] rtl:right-[22px]" : "ltr:left-0.5 rtl:right-0.5", "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all"])}"></span></button></div><div class="grid gap-3 sm:grid-cols-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/settings/banner",
        class: "flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3 transition-colors hover:border-primary-200 hover:bg-primary-50/40"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:image",
              class: "h-5 w-5 text-primary-600"
            }, null, _parent2, _scopeId));
            _push2(`<div${_scopeId}><p class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(unref(t)("settings.branding.bannerLink"))}</p><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("settings.branding.bannerLinkHelp"))}</p></div>`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:image",
                class: "h-5 w-5 text-primary-600"
              }),
              createVNode("div", null, [
                createVNode("p", { class: "text-sm font-medium text-gray-900" }, toDisplayString(unref(t)("settings.branding.bannerLink")), 1),
                createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(unref(t)("settings.branding.bannerLinkHelp")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/settings/storage",
        class: "flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3 transition-colors hover:border-primary-200 hover:bg-primary-50/40"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:cloud",
              class: "h-5 w-5 text-primary-600"
            }, null, _parent2, _scopeId));
            _push2(`<div${_scopeId}><p class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(unref(t)("settings.branding.storageLink"))}</p><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("settings.branding.storageLinkHelp"))}</p></div>`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:cloud",
                class: "h-5 w-5 text-primary-600"
              }),
              createVNode("div", null, [
                createVNode("p", { class: "text-sm font-medium text-gray-900" }, toDisplayString(unref(t)("settings.branding.storageLink")), 1),
                createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(unref(t)("settings.branding.storageLinkHelp")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/settings/database",
        class: "flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3 transition-colors hover:border-primary-200 hover:bg-primary-50/40 sm:col-span-2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:database",
              class: "h-5 w-5 text-primary-600"
            }, null, _parent2, _scopeId));
            _push2(`<div${_scopeId}><p class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(unref(t)("settings.branding.databaseLink"))}</p><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("settings.branding.databaseLinkHelp"))}</p></div>`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:database",
                class: "h-5 w-5 text-primary-600"
              }),
              createVNode("div", null, [
                createVNode("p", { class: "text-sm font-medium text-gray-900" }, toDisplayString(unref(t)("settings.branding.databaseLink")), 1),
                createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(unref(t)("settings.branding.databaseLinkHelp")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/BrandingCard.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_1 = Object.assign(_sfc_main$3, { __name: "AdminBrandingCard" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "LocationPicker",
  __ssrInlineRender: true,
  props: {
    lat: {},
    lng: {},
    heightClass: { default: "h-72" }
  },
  emits: ["update:lat", "update:lng"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const toast = useToast();
    ref();
    const searchQuery = ref("");
    const searching = ref(false);
    const locating = ref(false);
    let map = null;
    let marker = null;
    let internalUpdate = false;
    function round(n) {
      return Math.round(n * 1e6) / 1e6;
    }
    function commit(lat, lng) {
      internalUpdate = true;
      emit("update:lat", round(lat));
      emit("update:lng", round(lng));
      nextTick(() => internalUpdate = false);
    }
    watch(
      () => [props.lat, props.lng],
      ([la, ln]) => {
        if (internalUpdate || !map || !marker || la == null || ln == null) return;
        marker.setLatLng([la, ln]);
        map.panTo([la, ln]);
      }
    );
    async function search() {
      const q = searchQuery.value.trim();
      if (!q) return;
      searching.value = true;
      try {
        const res = await $fetch(
          "https://nominatim.openstreetmap.org/search",
          { query: { q, format: "json", limit: 1 } }
        );
        if (res?.[0]) {
          const lat = parseFloat(res[0].lat);
          const lng = parseFloat(res[0].lon);
          marker?.setLatLng([lat, lng]);
          map?.setView([lat, lng], 16);
          commit(lat, lng);
        } else {
          toast.warning(t("settings.locationPicker.notFound"));
        }
      } catch {
        toast.error(t("settings.locationPicker.searchFailed"));
      } finally {
        searching.value = false;
      }
    }
    function useMyLocation() {
      {
        toast.error(t("settings.locationPicker.geoUnavailable"));
        return;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiButton = __nuxt_component_2$1;
      const _component_ClientOnly = __nuxt_component_2$1$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-2" }, _attrs))}><div class="flex flex-wrap gap-2"><form class="relative flex-1">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:search",
        class: "pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 ltr:left-3 rtl:right-3"
      }, null, _parent));
      _push(`<input${ssrRenderAttr("value", unref(searchQuery))} type="search"${ssrRenderAttr("placeholder", unref(t)("settings.locationPicker.searchPlaceholder"))} class="h-9 w-full rounded-md border border-gray-200 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3"></form>`);
      _push(ssrRenderComponent(_component_UiButton, {
        type: "button",
        variant: "outline",
        size: "sm",
        class: "h-9 shrink-0",
        loading: unref(searching),
        onClick: search
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("settings.locationPicker.search"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("settings.locationPicker.search")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiButton, {
        type: "button",
        variant: "ghost",
        size: "sm",
        class: "h-9 shrink-0",
        loading: unref(locating),
        onClick: useMyLocation
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:locate-fixed",
              class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("settings.locationPicker.myLocation"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:locate-fixed",
                class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("settings.locationPicker.myLocation")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {
        fallback: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="${ssrRenderClass([__props.heightClass, "flex w-full items-center justify-center rounded-lg border border-gray-200 bg-gray-50"])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:map",
              class: "h-8 w-8 text-gray-300"
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", {
                class: ["flex w-full items-center justify-center rounded-lg border border-gray-200 bg-gray-50", __props.heightClass]
              }, [
                createVNode(_component_Icon, {
                  name: "lucide:map",
                  class: "h-8 w-8 text-gray-300"
                })
              ], 2)
            ];
          }
        })
      }, _parent));
      _push(`<p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("settings.locationPicker.hint"))}</p></div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/LocationPicker.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_0 = Object.assign(_sfc_main$2, { __name: "AdminLocationPicker" });
const inputClass = "h-9 w-full rounded-md border border-gray-200 px-3 text-sm font-mono focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "LocationField",
  __ssrInlineRender: true,
  props: {
    lat: {},
    lng: {}
  },
  emits: ["update:lat", "update:lng"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const lat = computed({
      get: () => props.lat,
      set: (v) => emit("update:lat", v)
    });
    const lng = computed({
      get: () => props.lng,
      set: (v) => emit("update:lng", v)
    });
    const popupOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminLocationPicker = __nuxt_component_0;
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiModal = __nuxt_component_2$2;
      const _component_UiButton = __nuxt_component_2$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-3" }, _attrs))}><div class="relative" style="${ssrRenderStyle(!unref(popupOpen) ? null : { display: "none" })}">`);
      _push(ssrRenderComponent(_component_AdminLocationPicker, {
        lat: unref(lat),
        "onUpdate:lat": ($event) => isRef(lat) ? lat.value = $event : null,
        lng: unref(lng),
        "onUpdate:lng": ($event) => isRef(lng) ? lng.value = $event : null,
        "height-class": "h-80 sm:h-96"
      }, null, _parent));
      _push(`<button type="button" class="absolute right-2 top-2 z-[500] flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm ring-1 ring-gray-200 backdrop-blur transition-colors hover:bg-white">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:maximize-2",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("settings.locationPicker.expand"))}</button></div><div class="grid grid-cols-2 gap-3"><div><label class="mb-1 block text-xs font-medium text-gray-500" for="lf-lat">${ssrInterpolate(unref(t)("settings.storefront.mapLat"))}</label><input id="lf-lat"${ssrRenderAttr("value", unref(lat))} type="number" step="0.000001" class="${ssrRenderClass(inputClass)}" placeholder="36.374500" dir="ltr"></div><div><label class="mb-1 block text-xs font-medium text-gray-500" for="lf-lng">${ssrInterpolate(unref(t)("settings.storefront.mapLng"))}</label><input id="lf-lng"${ssrRenderAttr("value", unref(lng))} type="number" step="0.000001" class="${ssrRenderClass(inputClass)}" placeholder="3.902400" dir="ltr"></div></div>`);
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(popupOpen),
        title: unref(t)("settings.locationPicker.popupTitle"),
        size: "2xl",
        onClose: ($event) => popupOpen.value = false
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiButton, {
              onClick: ($event) => popupOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("settings.locationPicker.done"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("settings.locationPicker.done")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex justify-end" }, [
                createVNode(_component_UiButton, {
                  onClick: ($event) => popupOpen.value = false
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("settings.locationPicker.done")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(popupOpen)) {
              _push2(ssrRenderComponent(_component_AdminLocationPicker, {
                lat: unref(lat),
                "onUpdate:lat": ($event) => isRef(lat) ? lat.value = $event : null,
                lng: unref(lng),
                "onUpdate:lng": ($event) => isRef(lng) ? lng.value = $event : null,
                "height-class": "h-[65vh]"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              unref(popupOpen) ? (openBlock(), createBlock(_component_AdminLocationPicker, {
                key: 0,
                lat: unref(lat),
                "onUpdate:lat": ($event) => isRef(lat) ? lat.value = $event : null,
                lng: unref(lng),
                "onUpdate:lng": ($event) => isRef(lng) ? lng.value = $event : null,
                "height-class": "h-[65vh]"
              }, null, 8, ["lat", "onUpdate:lat", "lng", "onUpdate:lng"])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/LocationField.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main$1, { __name: "AdminLocationField" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale, setLocale } = useI18n();
    const loading = ref(false);
    const seedLoading = ref(false);
    const clearLoading = ref(false);
    const { settings: fetchedSettings } = useSettings();
    const isDev = false;
    const settings = ref(null);
    watch(
      fetchedSettings,
      (newVal) => {
        if (newVal) {
          settings.value = JSON.parse(JSON.stringify(newVal));
        }
      },
      { immediate: true }
    );
    watch(() => settings.value?.language, async (newLang, oldLang) => {
      if (newLang && newLang !== locale.value) {
        setLocale(newLang);
      }
      if (newLang && oldLang && newLang !== oldLang) {
        try {
          await $fetch("/api/settings", {
            method: "POST",
            body: { language: newLang }
          });
        } catch (e) {
          console.error("Failed to save language setting:", e);
        }
      }
    });
    useToast();
    const ui = {
      card: "bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden",
      cardHeader: "px-4 py-3 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between",
      cardTitle: "text-xs font-bold text-gray-700 uppercase tracking-wider",
      cardBody: "p-5",
      label: "block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5",
      input: "block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900 sm:text-sm h-9 placeholder:text-gray-300 transition-shadow",
      inputSelect: "block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900 sm:text-sm h-9 bg-white",
      switchBase: "relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2",
      switchActive: "bg-gray-900",
      switchInactive: "bg-gray-200",
      switchKnob: "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
      switchKnobActive: "translate-x-4",
      switchKnobInactive: "translate-x-0"
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_AdminBrandingCard = __nuxt_component_1;
      const _component_AdminLocationField = __nuxt_component_2;
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6 max-w-5xl mx-auto" }, _attrs))}><div class="flex items-end justify-between border-b border-gray-200 pb-4"><div><h1 class="text-2xl font-semibold tracking-tight text-gray-900">${ssrInterpolate(unref(t)("settings.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("settings.subtitle"))}</p></div><button${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="inline-flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all">`);
      if (unref(loading)) {
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-4 w-4 animate-spin"
        }, null, _parent));
      } else {
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:save",
          class: "h-4 w-4"
        }, null, _parent));
      }
      _push(` ${ssrInterpolate(unref(t)("settings.saveChanges"))}</button></div><div class="grid gap-6 lg:grid-cols-12">`);
      if (unref(settings)) {
        _push(`<div class="lg:col-span-8 space-y-6">`);
        _push(ssrRenderComponent(_component_AdminBrandingCard, null, null, _parent));
        _push(`<div class="${ssrRenderClass(ui.card)}"><div class="${ssrRenderClass(ui.cardHeader)}"><h2 class="${ssrRenderClass(ui.cardTitle)}">${ssrInterpolate(unref(t)("settings.generalConfig"))}</h2>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:settings-2",
          class: "h-4 w-4 text-gray-400"
        }, null, _parent));
        _push(`</div><div class="${ssrRenderClass(ui.cardBody)}"><div class="grid gap-5 sm:grid-cols-2"><div class="sm:col-span-2"><label class="${ssrRenderClass(ui.label)}">${ssrInterpolate(unref(t)("settings.workspaceName"))}</label><input${ssrRenderAttr("value", unref(settings).businessName)} type="text" class="${ssrRenderClass(ui.input)}"${ssrRenderAttr("placeholder", unref(t)("settings.workspaceNamePlaceholder"))}></div><div><label class="${ssrRenderClass(ui.label)}">${ssrInterpolate(unref(t)("settings.currency"))}</label><select class="${ssrRenderClass(ui.inputSelect)}"><option value="DZD"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).currency) ? ssrLooseContain(unref(settings).currency, "DZD") : ssrLooseEqual(unref(settings).currency, "DZD")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.currencyDZD"))}</option><option value="EUR"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).currency) ? ssrLooseContain(unref(settings).currency, "EUR") : ssrLooseEqual(unref(settings).currency, "EUR")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.currencyEUR"))}</option><option value="USD"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).currency) ? ssrLooseContain(unref(settings).currency, "USD") : ssrLooseEqual(unref(settings).currency, "USD")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.currencyUSD"))}</option><option value="GBP"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).currency) ? ssrLooseContain(unref(settings).currency, "GBP") : ssrLooseEqual(unref(settings).currency, "GBP")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.currencyGBP"))}</option></select></div><div><label class="${ssrRenderClass(ui.label)}">${ssrInterpolate(unref(t)("settings.defaultMargin"))}</label><div class="relative rounded-md shadow-sm"><input${ssrRenderAttr("value", unref(settings).defaultMargin)} type="number" class="${ssrRenderClass([ui.input, "pr-8 font-mono"])}"><div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3"><span class="text-gray-500 sm:text-sm">%</span></div></div></div></div></div></div><div class="${ssrRenderClass(ui.card)}"><div class="${ssrRenderClass(ui.cardHeader)}"><h2 class="${ssrRenderClass(ui.cardTitle)}">${ssrInterpolate(unref(t)("settings.storefront.title"))}</h2>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:store",
          class: "h-4 w-4 text-gray-400"
        }, null, _parent));
        _push(`</div><div class="${ssrRenderClass(ui.cardBody)}"><div class="grid gap-5 sm:grid-cols-2"><div class="sm:col-span-2"><label class="${ssrRenderClass(ui.label)}">${ssrInterpolate(unref(t)("settings.storefront.siteUrl"))}</label><input${ssrRenderAttr("value", unref(settings).siteUrl)} type="url" class="${ssrRenderClass(ui.input)}" placeholder="https://shop.example.com" dir="ltr"><p class="mt-1 text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.storefront.siteUrlHelp"))}</p></div><div><label class="${ssrRenderClass(ui.label)}">${ssrInterpolate(unref(t)("settings.storefront.countryCode"))}</label><input${ssrRenderAttr("value", unref(settings).phoneCountryCode)} type="text" class="${ssrRenderClass([ui.input, "font-mono"])}" placeholder="+213" dir="ltr"><p class="mt-1 text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.storefront.countryCodeHelp"))}</p></div><div><label class="${ssrRenderClass(ui.label)}">${ssrInterpolate(unref(t)("settings.storefront.storePhone"))}</label><input${ssrRenderAttr("value", unref(settings).storePhone)} type="tel" class="${ssrRenderClass(ui.input)}" placeholder="0555 12 34 56" dir="ltr"><p class="mt-1 text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.storefront.storePhoneHelp"))}</p></div><div class="sm:col-span-2"><label class="${ssrRenderClass(ui.label)}">${ssrInterpolate(unref(t)("settings.storefront.storeAddress"))}</label><input${ssrRenderAttr("value", unref(settings).storeAddress)} type="text" class="${ssrRenderClass(ui.input)}"${ssrRenderAttr("placeholder", unref(t)("settings.storefront.storeAddressPlaceholder"))}></div><div class="sm:col-span-2"><label class="${ssrRenderClass(ui.label)}">${ssrInterpolate(unref(t)("settings.storefront.mapPin"))}</label><p class="mb-2 text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.storefront.mapHelp"))}</p>`);
        _push(ssrRenderComponent(_component_AdminLocationField, {
          lat: unref(settings).mapLat,
          "onUpdate:lat": ($event) => unref(settings).mapLat = $event,
          lng: unref(settings).mapLng,
          "onUpdate:lng": ($event) => unref(settings).mapLng = $event
        }, null, _parent));
        _push(`</div><div><label class="${ssrRenderClass(ui.label)}">Facebook</label><input${ssrRenderAttr("value", unref(settings).facebookUrl)} type="url" class="${ssrRenderClass(ui.input)}" placeholder="https://facebook.com/…" dir="ltr"></div><div><label class="${ssrRenderClass(ui.label)}">Instagram</label><input${ssrRenderAttr("value", unref(settings).instagramUrl)} type="url" class="${ssrRenderClass(ui.input)}" placeholder="https://instagram.com/…" dir="ltr"></div><div class="sm:col-span-2"><label class="${ssrRenderClass(ui.label)}">TikTok</label><input${ssrRenderAttr("value", unref(settings).tiktokUrl)} type="url" class="${ssrRenderClass(ui.input)}" placeholder="https://tiktok.com/@…" dir="ltr"><p class="mt-1 text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.storefront.socialHelp"))}</p></div></div></div></div><div class="${ssrRenderClass(ui.card)}"><div class="${ssrRenderClass(ui.cardHeader)}"><h2 class="${ssrRenderClass(ui.cardTitle)}">${ssrInterpolate(unref(t)("settings.languageAppearance"))}</h2>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:palette",
          class: "h-4 w-4 text-gray-400"
        }, null, _parent));
        _push(`</div><div class="${ssrRenderClass(ui.cardBody)}"><div class="grid gap-5 sm:grid-cols-2"><div><label class="${ssrRenderClass(ui.label)}">${ssrInterpolate(unref(t)("settings.language"))}</label><select class="${ssrRenderClass(ui.inputSelect)}"><option value="fr"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).language) ? ssrLooseContain(unref(settings).language, "fr") : ssrLooseEqual(unref(settings).language, "fr")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.languageFR"))}</option><option value="en"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).language) ? ssrLooseContain(unref(settings).language, "en") : ssrLooseEqual(unref(settings).language, "en")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.languageEN"))}</option><option value="ar"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).language) ? ssrLooseContain(unref(settings).language, "ar") : ssrLooseEqual(unref(settings).language, "ar")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.languageAR"))}</option></select></div></div></div></div><div class="grid gap-4 sm:grid-cols-3">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin/taxes",
          class: "group relative flex flex-col justify-between overflow-hidden rounded-lg border border-gray-200 bg-white p-4 hover:border-gray-300 hover:shadow-md transition-all"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-center justify-between mb-3"${_scopeId}><div class="flex h-8 w-8 items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-colors"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:percent",
                class: "h-4 w-4 text-gray-500 group-hover:text-gray-900"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-right",
                class: "h-4 w-4 text-gray-300 group-hover:text-gray-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
              }, null, _parent2, _scopeId));
              _push2(`</div><div${_scopeId}><h3 class="font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(unref(t)("nav.taxes"))}</h3><p class="text-xs text-gray-500 mt-1"${_scopeId}>${ssrInterpolate(unref(t)("settings.manageTaxes"))}</p></div>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                  createVNode("div", { class: "flex h-8 w-8 items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-colors" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:percent",
                      class: "h-4 w-4 text-gray-500 group-hover:text-gray-900"
                    })
                  ]),
                  createVNode(_component_Icon, {
                    name: "lucide:arrow-right",
                    class: "h-4 w-4 text-gray-300 group-hover:text-gray-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
                  })
                ]),
                createVNode("div", null, [
                  createVNode("h3", { class: "font-semibold text-gray-900" }, toDisplayString(unref(t)("nav.taxes")), 1),
                  createVNode("p", { class: "text-xs text-gray-500 mt-1" }, toDisplayString(unref(t)("settings.manageTaxes")), 1)
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin/categories",
          class: "group relative flex flex-col justify-between overflow-hidden rounded-lg border border-gray-200 bg-white p-4 hover:border-gray-300 hover:shadow-md transition-all"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-center justify-between mb-3"${_scopeId}><div class="flex h-8 w-8 items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-colors"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:folder-tree",
                class: "h-4 w-4 text-gray-500 group-hover:text-gray-900"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-right",
                class: "h-4 w-4 text-gray-300 group-hover:text-gray-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
              }, null, _parent2, _scopeId));
              _push2(`</div><div${_scopeId}><h3 class="font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(unref(t)("nav.categories"))}</h3><p class="text-xs text-gray-500 mt-1"${_scopeId}>${ssrInterpolate(unref(t)("settings.organizeInventory"))}</p></div>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                  createVNode("div", { class: "flex h-8 w-8 items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-colors" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:folder-tree",
                      class: "h-4 w-4 text-gray-500 group-hover:text-gray-900"
                    })
                  ]),
                  createVNode(_component_Icon, {
                    name: "lucide:arrow-right",
                    class: "h-4 w-4 text-gray-300 group-hover:text-gray-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
                  })
                ]),
                createVNode("div", null, [
                  createVNode("h3", { class: "font-semibold text-gray-900" }, toDisplayString(unref(t)("nav.categories")), 1),
                  createVNode("p", { class: "text-xs text-gray-500 mt-1" }, toDisplayString(unref(t)("settings.organizeInventory")), 1)
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin/suppliers",
          class: "group relative flex flex-col justify-between overflow-hidden rounded-lg border border-gray-200 bg-white p-4 hover:border-gray-300 hover:shadow-md transition-all"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-center justify-between mb-3"${_scopeId}><div class="flex h-8 w-8 items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-colors"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:truck",
                class: "h-4 w-4 text-gray-500 group-hover:text-gray-900"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-right",
                class: "h-4 w-4 text-gray-300 group-hover:text-gray-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
              }, null, _parent2, _scopeId));
              _push2(`</div><div${_scopeId}><h3 class="font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(unref(t)("nav.suppliers"))}</h3><p class="text-xs text-gray-500 mt-1"${_scopeId}>${ssrInterpolate(unref(t)("settings.manageVendors"))}</p></div>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                  createVNode("div", { class: "flex h-8 w-8 items-center justify-center rounded-md bg-gray-50 border border-gray-100 group-hover:bg-white group-hover:border-gray-200 transition-colors" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:truck",
                      class: "h-4 w-4 text-gray-500 group-hover:text-gray-900"
                    })
                  ]),
                  createVNode(_component_Icon, {
                    name: "lucide:arrow-right",
                    class: "h-4 w-4 text-gray-300 group-hover:text-gray-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
                  })
                ]),
                createVNode("div", null, [
                  createVNode("h3", { class: "font-semibold text-gray-900" }, toDisplayString(unref(t)("nav.suppliers")), 1),
                  createVNode("p", { class: "text-xs text-gray-500 mt-1" }, toDisplayString(unref(t)("settings.manageVendors")), 1)
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="lg:col-span-4 space-y-6">`);
      if (unref(settings)) {
        _push(`<div class="${ssrRenderClass(ui.card)}"><div class="${ssrRenderClass(ui.cardHeader)}"><h2 class="${ssrRenderClass(ui.cardTitle)}">${ssrInterpolate(unref(t)("settings.notifications"))}</h2>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:bell",
          class: "h-4 w-4 text-gray-400"
        }, null, _parent));
        _push(`</div><div class="divide-y divide-gray-100"><div class="flex items-center justify-between p-4"><div class="flex-1 pr-4"><p class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("settings.lowStockAlert"))}</p><p class="text-xs text-gray-500 mt-0.5">${ssrInterpolate(unref(t)("settings.lowStockAlertDesc"))}</p></div><button type="button" class="group"><span class="${ssrRenderClass([
          unref(settings).stockAlerts.lowStock ? ui.switchActive : ui.switchInactive,
          ui.switchBase
        ])}"><span class="${ssrRenderClass([
          unref(settings).stockAlerts.lowStock ? ui.switchKnobActive : ui.switchKnobInactive,
          ui.switchKnob
        ])}"></span></span></button></div><div class="flex items-center justify-between p-4"><div class="flex-1 pr-4"><p class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("settings.outOfStock"))}</p><p class="text-xs text-gray-500 mt-0.5">${ssrInterpolate(unref(t)("settings.outOfStockDesc"))}</p></div><button type="button" class="group"><span class="${ssrRenderClass([
          unref(settings).stockAlerts.outOfStock ? ui.switchActive : ui.switchInactive,
          ui.switchBase
        ])}"><span class="${ssrRenderClass([
          unref(settings).stockAlerts.outOfStock ? ui.switchKnobActive : ui.switchKnobInactive,
          ui.switchKnob
        ])}"></span></span></button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(isDev)) {
        _push(`<div class="${ssrRenderClass([ui.card, "border-amber-200 bg-amber-50/30"])}"><div class="${ssrRenderClass([ui.cardHeader, "bg-amber-50 border-amber-100"])}"><h2 class="${ssrRenderClass([ui.cardTitle, "text-amber-700"])}">${ssrInterpolate(unref(t)("settings.developerTools"))}</h2>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:code-2",
          class: "h-4 w-4 text-amber-500"
        }, null, _parent));
        _push(`</div><div class="p-4 space-y-4"><div class="flex items-start gap-3"><div class="flex-shrink-0 mt-0.5"><div class="flex h-8 w-8 items-center justify-center rounded-md bg-amber-100 border border-amber-200">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:database",
          class: "h-4 w-4 text-amber-600"
        }, null, _parent));
        _push(`</div></div><div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("settings.seedDatabase"))}</p><p class="text-xs text-gray-500 mt-0.5">${ssrInterpolate(unref(t)("settings.seedDatabaseDesc"))}</p></div></div><button${ssrIncludeBooleanAttr(unref(seedLoading) || unref(clearLoading)) ? " disabled" : ""} class="w-full inline-flex items-center justify-center gap-2 rounded-md bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all">`);
        if (unref(seedLoading)) {
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:loader-2",
            class: "h-4 w-4 animate-spin"
          }, null, _parent));
        } else {
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:sparkles",
            class: "h-4 w-4"
          }, null, _parent));
        }
        _push(` ${ssrInterpolate(unref(seedLoading) ? unref(t)("settings.seeding") : unref(t)("settings.seedSampleData"))}</button><div class="border-t border-amber-200 pt-4 mt-4"><div class="flex items-start gap-3 mb-3"><div class="flex-shrink-0 mt-0.5"><div class="flex h-8 w-8 items-center justify-center rounded-md bg-red-100 border border-red-200">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:trash-2",
          class: "h-4 w-4 text-red-600"
        }, null, _parent));
        _push(`</div></div><div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("settings.clearDatabase"))}</p><p class="text-xs text-gray-500 mt-0.5">${ssrInterpolate(unref(t)("settings.clearDatabaseDesc"))}</p></div></div><button${ssrIncludeBooleanAttr(unref(clearLoading) || unref(seedLoading)) ? " disabled" : ""} class="w-full inline-flex items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all">`);
        if (unref(clearLoading)) {
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:loader-2",
            class: "h-4 w-4 animate-spin"
          }, null, _parent));
        } else {
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:trash-2",
            class: "h-4 w-4"
          }, null, _parent));
        }
        _push(` ${ssrInterpolate(unref(clearLoading) ? unref(t)("settings.clearing") : unref(t)("settings.clearAllData"))}</button></div><p class="text-xs text-amber-600 text-center">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:alert-triangle",
          class: "h-3 w-3 inline-block mr-1"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(t)("settings.actionsCannotBeUndone"))}</p></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/settings/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CkLlTPTY.mjs.map

import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, f as useRouter, e as useFetch, u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2$1 } from './HeroBanner-4cCXDg4f.mjs';
import { _ as __nuxt_component_3 } from './EmptyState-Zgd62iW4.mjs';
import { defineComponent, withAsyncContext, reactive, watch, ref, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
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
import './nuxt-link-CKeP9Dwu.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';

const inputClass$1 = "h-9 w-full rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100";
const narrowClass$1 = "h-9 rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "LandingContentCard",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const toast = useToast();
    const { data: raw, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", {
      key: "settings-landing-content"
    }, "$ILoop-jZFA")), __temp = await __temp, __restore(), __temp);
    const partners = ref([]);
    const testimonials = ref([]);
    const deals = reactive({ enabled: false, title: "", text: "", url: "/shop" });
    watch(
      raw,
      (s) => {
        if (!s) return;
        partners.value = Array.isArray(s.partners) ? [...s.partners] : [];
        testimonials.value = Array.isArray(s.testimonials) ? [...s.testimonials] : [];
        deals.enabled = !!s.dealsEnabled;
        deals.title = s.dealsTitle || "";
        deals.text = s.dealsText || "";
        deals.url = s.dealsUrl || "/shop";
      },
      { immediate: true }
    );
    const saving = ref(false);
    const uploadingPartner = ref(false);
    const partnerInput = ref();
    const partnerName = ref("");
    function addTestimonial() {
      testimonials.value.push({ name: "", text: "", rating: 5 });
    }
    async function save() {
      saving.value = true;
      try {
        await $fetch("/api/settings", {
          method: "POST",
          body: {
            partners: partners.value.filter((p) => p.imageUrl),
            testimonials: testimonials.value.filter((tm) => tm.name.trim() && tm.text.trim()),
            dealsEnabled: deals.enabled,
            dealsTitle: deals.title || null,
            dealsText: deals.text || null,
            dealsUrl: deals.url || "/shop"
          }
        });
        await refresh();
        toast.success(t("settings.content.saved"));
      } catch (e) {
        toast.error(e?.data?.message || t("settings.content.saveFailed"));
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiButton = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "rounded-lg border border-gray-200 bg-white p-5 shadow-sm" }, _attrs))}><h2 class="mb-4 text-base font-semibold text-gray-900">${ssrInterpolate(unref(t)("settings.content.title"))}</h2><div class="space-y-6"><section><h3 class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("settings.content.partners"))}</h3>`);
      if (unref(partners).length) {
        _push(`<div class="mb-3 flex flex-wrap gap-3"><!--[-->`);
        ssrRenderList(unref(partners), (partner, i) => {
          _push(`<div class="group relative flex h-14 w-28 items-center justify-center rounded-lg border border-gray-100 bg-gray-50 p-2"><img${ssrRenderAttr("src", partner.imageUrl)}${ssrRenderAttr("alt", partner.name)} class="max-h-full max-w-full object-contain"><button type="button" class="absolute -right-1.5 -top-1.5 hidden h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white group-hover:flex"${ssrRenderAttr("aria-label", `${unref(t)("app.delete")} ${partner.name}`)}>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            class: "h-3 w-3"
          }, null, _parent));
          _push(`</button></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex gap-2"><input${ssrRenderAttr("value", unref(partnerName))} type="text" class="${ssrRenderClass(inputClass$1)}"${ssrRenderAttr("placeholder", unref(t)("settings.content.partnerName"))}>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "outline",
        size: "sm",
        class: "h-9 shrink-0",
        loading: unref(uploadingPartner),
        onClick: ($event) => unref(partnerInput)?.click()
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:upload",
              class: "h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("settings.content.partnerUpload"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:upload",
                class: "h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("settings.content.partnerUpload")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<input type="file" accept="image/*" class="hidden"></div></section><section><div class="mb-2 flex items-center justify-between"><h3 class="text-xs font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("settings.content.testimonials"))}</h3>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "ghost",
        size: "sm",
        onClick: addTestimonial
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:plus",
              class: "h-3.5 w-3.5 ltr:mr-1 rtl:ml-1"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("settings.content.addTestimonial"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:plus",
                class: "h-3.5 w-3.5 ltr:mr-1 rtl:ml-1"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("settings.content.addTestimonial")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><!--[-->`);
      ssrRenderList(unref(testimonials), (tm, i) => {
        _push(`<div class="mb-2 flex flex-wrap items-start gap-2 sm:flex-nowrap"><input${ssrRenderAttr("value", tm.name)} type="text" class="${ssrRenderClass([narrowClass$1, "w-full shrink-0 sm:w-36"])}"${ssrRenderAttr("placeholder", unref(t)("settings.content.tmName"))}><input${ssrRenderAttr("value", tm.text)} type="text" class="${ssrRenderClass([inputClass$1, "min-w-0 flex-1 basis-48"])}" maxlength="280"${ssrRenderAttr("placeholder", unref(t)("settings.content.tmText"))}><select class="${ssrRenderClass([narrowClass$1, "w-16 shrink-0"])}"${ssrRenderAttr("aria-label", unref(t)("settings.content.tmRating"))}><!--[-->`);
        ssrRenderList([5, 4, 3, 2, 1], (r) => {
          _push(`<option${ssrRenderAttr("value", r)}${ssrIncludeBooleanAttr(Array.isArray(tm.rating) ? ssrLooseContain(tm.rating, r) : ssrLooseEqual(tm.rating, r)) ? " selected" : ""}>${ssrInterpolate(r)}★</option>`);
        });
        _push(`<!--]--></select><button type="button" class="mt-1.5 rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"${ssrRenderAttr("aria-label", unref(t)("app.delete"))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          class: "h-4 w-4"
        }, null, _parent));
        _push(`</button></div>`);
      });
      _push(`<!--]-->`);
      if (!unref(testimonials).length) {
        _push(`<p class="text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.content.noTestimonials"))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section><section><label class="mb-2 flex items-center gap-2.5"><input${ssrIncludeBooleanAttr(Array.isArray(unref(deals).enabled) ? ssrLooseContain(unref(deals).enabled, null) : unref(deals).enabled) ? " checked" : ""} type="checkbox" class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"><span class="text-xs font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("settings.content.deals"))}</span></label>`);
      if (unref(deals).enabled) {
        _push(`<div class="grid gap-2 sm:grid-cols-2"><input${ssrRenderAttr("value", unref(deals).title)} type="text" class="${ssrRenderClass(inputClass$1)}"${ssrRenderAttr("placeholder", unref(t)("settings.content.dealsTitle"))}><input${ssrRenderAttr("value", unref(deals).url)} type="text" class="${ssrRenderClass(inputClass$1)}"${ssrRenderAttr("placeholder", unref(t)("settings.content.dealsUrl"))} dir="ltr"><input${ssrRenderAttr("value", unref(deals).text)} type="text" class="${ssrRenderClass([inputClass$1, "sm:col-span-2"])}"${ssrRenderAttr("placeholder", unref(t)("settings.content.dealsText"))}></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section><div class="flex justify-end border-t border-gray-100 pt-4">`);
      _push(ssrRenderComponent(_component_UiButton, {
        loading: unref(saving),
        onClick: save
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("settings.content.save"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("settings.content.save")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/LandingContentCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_4 = Object.assign(_sfc_main$1, { __name: "AdminLandingContentCard" });
const inputClass = "h-9 w-full rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100";
const narrowClass = "h-9 rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "banner",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const toast = useToast();
    const router = useRouter();
    const { data: slides, refresh: refreshSlides } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/banner", "$5-1WfTXjwp")), __temp = await __temp, __restore(), __temp);
    const { data: rawSettings, refresh: refreshSettings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", {
      key: "settings-banner-page"
    }, "$PnN3DpR1vL")), __temp = await __temp, __restore(), __temp);
    const globals = reactive({
      bannerEnabled: false,
      bannerMode: "slideshow",
      bannerInterval: 6,
      bannerOverlayOpacity: 45
    });
    watch(
      rawSettings,
      (s) => {
        if (!s) return;
        globals.bannerEnabled = !!s.bannerEnabled;
        globals.bannerMode = s.bannerMode === "single" ? "single" : "slideshow";
        globals.bannerInterval = Math.round((s.bannerInterval || 6e3) / 1e3);
        globals.bannerOverlayOpacity = s.bannerOverlayOpacity ?? 45;
      },
      { immediate: true }
    );
    const savingGlobals = ref(false);
    async function saveGlobals() {
      savingGlobals.value = true;
      try {
        await $fetch("/api/settings", {
          method: "POST",
          body: {
            bannerEnabled: globals.bannerEnabled,
            bannerMode: globals.bannerMode,
            bannerInterval: Math.max(2500, globals.bannerInterval * 1e3),
            bannerOverlayOpacity: globals.bannerOverlayOpacity
          }
        });
        await refreshSettings();
        toast.success(t("settings.banner.globalsSaved"));
      } catch (e) {
        toast.error(e?.data?.message || t("settings.banner.saveFailed"));
      } finally {
        savingGlobals.value = false;
      }
    }
    const { data: categories } = useFetch("/api/shop/categories", { key: "shop-categories" }, "$5-Txv7sS5U");
    const internalRoutes = computed(() => [
      { label: t("settings.banner.routeHome"), value: "/" },
      { label: t("settings.banner.routeShop"), value: "/shop" },
      { label: t("settings.banner.routeCart"), value: "/cart" },
      ...(categories.value || []).map((c) => ({
        label: `${t("settings.banner.routeCategory")}: ${c.name}`,
        value: `/category/${c.slug}`
      }))
    ]);
    const drafts = reactive({});
    watch(
      slides,
      (list) => {
        for (const s of list || []) {
          if (!drafts[s.id]) {
            drafts[s.id] = {
              headline: s.headline || "",
              subheadline: s.subheadline || "",
              textPosition: !s.textPosition || ["start", "center", "end"].includes(s.textPosition) ? `middle-${s.textPosition || "center"}` : s.textPosition,
              cta1Label: s.cta1Label || "",
              cta1Url: s.cta1Url || "/shop",
              cta2Label: s.cta2Label || "",
              cta2Kind: s.cta2External ? "external" : "internal",
              cta2Url: s.cta2Url || "",
              active: !!s.active
            };
          }
        }
      },
      { immediate: true }
    );
    const busy = ref(null);
    async function saveSlide(id) {
      const draft = drafts[id];
      if (!draft) return;
      busy.value = id;
      try {
        const form = new FormData();
        form.append("headline", draft.headline);
        form.append("subheadline", draft.subheadline);
        form.append("textPosition", draft.textPosition);
        form.append("cta1Label", draft.cta1Label);
        form.append("cta1Url", draft.cta1Url);
        form.append("cta2Label", draft.cta2Label);
        form.append("cta2Url", draft.cta2Url);
        form.append("cta2External", String(draft.cta2Kind === "external"));
        form.append("active", String(draft.active));
        await $fetch(`/api/banner/${id}`, { method: "PUT", body: form });
        await refreshSlides();
        toast.success(t("settings.banner.slideSaved"));
      } catch (e) {
        toast.error(e?.data?.message || t("settings.banner.saveFailed"));
      } finally {
        busy.value = null;
      }
    }
    const adding = ref(false);
    const newImageInput = ref();
    const preview = computed(() => ({
      enabled: true,
      mode: globals.bannerMode,
      interval: Math.max(2500, globals.bannerInterval * 1e3),
      overlayOpacity: globals.bannerOverlayOpacity,
      slides: (slides.value || []).filter((s) => drafts[s.id]?.active !== false).map((s) => ({
        id: s.id,
        imageUrl: s.imageUrl,
        headline: drafts[s.id]?.headline || null,
        subheadline: drafts[s.id]?.subheadline || null,
        textPosition: drafts[s.id]?.textPosition || "middle-center",
        cta1Label: drafts[s.id]?.cta1Label || null,
        cta1Url: drafts[s.id]?.cta1Url || "/shop",
        cta2Label: drafts[s.id]?.cta2Label || null,
        cta2Url: drafts[s.id]?.cta2Url || null,
        cta2External: drafts[s.id]?.cta2Kind === "external"
      }))
    }));
    const positionGrid = [
      "top-start",
      "top-center",
      "top-end",
      "middle-start",
      "middle-center",
      "middle-end",
      "bottom-start",
      "bottom-center",
      "bottom-end"
    ];
    function positionLabel(pos) {
      const [v, h] = pos.split("-");
      return `${t(`settings.banner.pos_${v}`)} · ${t(`settings.banner.pos_${h}`)}`;
    }
    useHead({ title: t("settings.banner.title") });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = __nuxt_component_2;
      const _component_Icon = __nuxt_component_0$1;
      const _component_StoreHeroBanner = __nuxt_component_2$1;
      const _component_UiEmptyState = __nuxt_component_3;
      const _component_AdminLandingContentCard = __nuxt_component_4;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "ghost",
        size: "icon",
        onClick: ($event) => unref(router).push("/admin/settings")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:arrow-left",
              class: "h-5 w-5 rtl:rotate-180"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:arrow-left",
                class: "h-5 w-5 rtl:rotate-180"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex-1"><h1 class="text-2xl font-semibold tracking-tight text-gray-900">${ssrInterpolate(unref(t)("settings.banner.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("settings.banner.subtitle"))}</p></div></div><div class="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"><div class="grid gap-5 md:grid-cols-4"><label class="flex items-center gap-3"><button type="button" role="switch"${ssrRenderAttr("aria-checked", unref(globals).bannerEnabled)} class="${ssrRenderClass([unref(globals).bannerEnabled ? "bg-primary-600" : "bg-gray-200", "relative h-6 w-11 shrink-0 rounded-full transition-colors"])}"><span class="${ssrRenderClass([unref(globals).bannerEnabled ? "ltr:left-[22px] rtl:right-[22px]" : "ltr:left-0.5 rtl:right-0.5", "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all"])}"></span></button><span class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("settings.banner.enabled"))}</span></label><fieldset><legend class="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("settings.banner.mode"))}</legend><div class="flex gap-2"><!--[-->`);
      ssrRenderList(["single", "slideshow"], (mode) => {
        _push(`<button type="button" class="${ssrRenderClass([unref(globals).bannerMode === mode ? "border-primary-600 bg-primary-600 text-white" : "border-gray-200 text-gray-600 hover:bg-gray-50", "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors"])}"${ssrRenderAttr("aria-pressed", unref(globals).bannerMode === mode)}>${ssrInterpolate(unref(t)(`settings.banner.mode_${mode}`))}</button>`);
      });
      _push(`<!--]--></div></fieldset><div><label class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500" for="bn-interval">${ssrInterpolate(unref(t)("settings.banner.interval"))}</label><div class="flex items-center gap-2"><input id="bn-interval"${ssrRenderAttr("value", unref(globals).bannerInterval)} type="number" min="3" max="30" class="h-9 w-20 rounded-md border border-gray-200 px-3 text-sm font-mono focus:border-primary-500 focus:outline-none"><span class="text-sm text-gray-500">s</span></div></div><div><label class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500" for="bn-opacity">${ssrInterpolate(unref(t)("settings.banner.overlay"))}: ${ssrInterpolate(unref(globals).bannerOverlayOpacity)}% </label><input id="bn-opacity"${ssrRenderAttr("value", unref(globals).bannerOverlayOpacity)} type="range" min="0" max="90" step="5" class="w-full accent-primary-600"></div></div><div class="mt-4 flex justify-end border-t border-gray-100 pt-4">`);
      _push(ssrRenderComponent(_component_UiButton, {
        loading: unref(savingGlobals),
        onClick: saveGlobals
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("settings.banner.saveGlobals"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("settings.banner.saveGlobals")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div><h2 class="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("settings.banner.preview"))}</h2><div class="overflow-hidden rounded-xl border border-gray-200 shadow-sm">`);
      if (unref(preview).slides.length) {
        _push(ssrRenderComponent(_component_StoreHeroBanner, { banner: unref(preview) }, null, _parent));
      } else {
        _push(`<div class="flex h-48 items-center justify-center bg-gray-50 text-sm text-gray-400">${ssrInterpolate(unref(t)("settings.banner.noSlides"))}</div>`);
      }
      _push(`</div></div><div class="space-y-4"><div class="flex items-center justify-between"><h2 class="text-sm font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("settings.banner.slides"))} (${ssrInterpolate(unref(slides)?.length || 0)}) </h2>`);
      _push(ssrRenderComponent(_component_UiButton, {
        loading: unref(adding),
        onClick: ($event) => unref(newImageInput)?.click()
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:image-plus",
              class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("settings.banner.addSlide"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:image-plus",
                class: "h-4 w-4 ltr:mr-2 rtl:ml-2"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("settings.banner.addSlide")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<input type="file" accept="image/*" class="hidden"></div><!--[-->`);
      ssrRenderList(unref(slides) || [], (slide, index) => {
        _push(`<div class="${ssrRenderClass([unref(drafts)[slide.id]?.active === false ? "opacity-60" : "", "rounded-lg border border-gray-200 bg-white p-5 shadow-sm"])}"><div class="flex flex-col gap-5 lg:flex-row"><div class="w-full shrink-0 lg:w-56"><div class="relative aspect-video overflow-hidden rounded-lg border border-gray-100 bg-gray-50">`);
        if (slide.imageUrl) {
          _push(`<img${ssrRenderAttr("src", slide.imageUrl)} alt="" class="h-full w-full object-cover">`);
        } else {
          _push(`<div class="flex h-full items-center justify-center text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.banner.textOnly"))}</div>`);
        }
        _push(`</div><div class="mt-2 flex items-center gap-1.5"><label class="cursor-pointer rounded-md bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-200">${ssrInterpolate(unref(t)("settings.banner.replaceImage"))} <input type="file" accept="image/*" class="hidden"></label><button type="button" class="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 disabled:opacity-30"${ssrIncludeBooleanAttr(index === 0) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("settings.banner.moveUp"))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:arrow-up",
          class: "h-4 w-4"
        }, null, _parent));
        _push(`</button><button type="button" class="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 disabled:opacity-30"${ssrIncludeBooleanAttr(index === (unref(slides)?.length || 1) - 1) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("settings.banner.moveDown"))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:arrow-down",
          class: "h-4 w-4"
        }, null, _parent));
        _push(`</button><button type="button" class="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"${ssrRenderAttr("aria-label", unref(t)("app.delete"))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:trash-2",
          class: "h-4 w-4"
        }, null, _parent));
        _push(`</button></div></div>`);
        if (unref(drafts)[slide.id]) {
          _push(`<div class="grid flex-1 gap-4 sm:grid-cols-2"><div class="sm:col-span-2"><label class="mb-1 block text-xs font-medium text-gray-500">${ssrInterpolate(unref(t)("settings.banner.headline"))}</label><input${ssrRenderAttr("value", unref(drafts)[slide.id].headline)} type="text" class="${ssrRenderClass(inputClass)}" maxlength="120"></div><div class="sm:col-span-2"><label class="mb-1 block text-xs font-medium text-gray-500">${ssrInterpolate(unref(t)("settings.banner.subheadline"))}</label><input${ssrRenderAttr("value", unref(drafts)[slide.id].subheadline)} type="text" class="${ssrRenderClass(inputClass)}" maxlength="200"></div><div><label class="mb-1 block text-xs font-medium text-gray-500">${ssrInterpolate(unref(t)("settings.banner.position"))}</label><div class="flex items-center gap-3"><div class="grid w-24 grid-cols-3 gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1.5" role="radiogroup"${ssrRenderAttr("aria-label", unref(t)("settings.banner.position"))}><!--[-->`);
          ssrRenderList(positionGrid, (pos) => {
            _push(`<button type="button" role="radio" class="${ssrRenderClass([unref(drafts)[slide.id].textPosition === pos ? "bg-primary-600" : "bg-white hover:bg-primary-100", "flex h-6 items-center justify-center rounded transition-colors"])}"${ssrRenderAttr("aria-checked", unref(drafts)[slide.id].textPosition === pos)}${ssrRenderAttr("title", positionLabel(pos))}><span class="${ssrRenderClass([unref(drafts)[slide.id].textPosition === pos ? "bg-white" : "bg-gray-300", "h-1.5 w-1.5 rounded-full"])}"></span></button>`);
          });
          _push(`<!--]--></div><span class="text-xs text-gray-500">${ssrInterpolate(positionLabel(unref(drafts)[slide.id].textPosition))}</span></div></div><label class="flex items-end gap-2 pb-1.5"><input${ssrIncludeBooleanAttr(Array.isArray(unref(drafts)[slide.id].active) ? ssrLooseContain(unref(drafts)[slide.id].active, null) : unref(drafts)[slide.id].active) ? " checked" : ""} type="checkbox" class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"><span class="text-sm text-gray-700">${ssrInterpolate(unref(t)("settings.banner.slideActive"))}</span></label><div><label class="mb-1 block text-xs font-medium text-gray-500">${ssrInterpolate(unref(t)("settings.banner.cta1"))}</label><div class="flex gap-2"><input${ssrRenderAttr("value", unref(drafts)[slide.id].cta1Label)} type="text" class="${ssrRenderClass(inputClass)}"${ssrRenderAttr("placeholder", unref(t)("settings.banner.ctaLabel"))} maxlength="40"><select class="${ssrRenderClass([narrowClass, "w-44 shrink-0"])}"><!--[-->`);
          ssrRenderList(unref(internalRoutes), (r) => {
            _push(`<option${ssrRenderAttr("value", r.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(drafts)[slide.id].cta1Url) ? ssrLooseContain(unref(drafts)[slide.id].cta1Url, r.value) : ssrLooseEqual(unref(drafts)[slide.id].cta1Url, r.value)) ? " selected" : ""}>${ssrInterpolate(r.label)}</option>`);
          });
          _push(`<!--]--></select></div></div><div><label class="mb-1 block text-xs font-medium text-gray-500">${ssrInterpolate(unref(t)("settings.banner.cta2"))}</label><div class="space-y-2"><div class="flex gap-2"><input${ssrRenderAttr("value", unref(drafts)[slide.id].cta2Label)} type="text" class="${ssrRenderClass(inputClass)}"${ssrRenderAttr("placeholder", unref(t)("settings.banner.ctaLabel"))} maxlength="40"><select class="${ssrRenderClass([narrowClass, "w-36 shrink-0"])}"><option value="internal"${ssrIncludeBooleanAttr(Array.isArray(unref(drafts)[slide.id].cta2Kind) ? ssrLooseContain(unref(drafts)[slide.id].cta2Kind, "internal") : ssrLooseEqual(unref(drafts)[slide.id].cta2Kind, "internal")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.banner.internal"))}</option><option value="external"${ssrIncludeBooleanAttr(Array.isArray(unref(drafts)[slide.id].cta2Kind) ? ssrLooseContain(unref(drafts)[slide.id].cta2Kind, "external") : ssrLooseEqual(unref(drafts)[slide.id].cta2Kind, "external")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.banner.external"))}</option></select></div>`);
          if (unref(drafts)[slide.id].cta2Kind === "internal") {
            _push(`<select class="${ssrRenderClass(inputClass)}"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(drafts)[slide.id].cta2Url) ? ssrLooseContain(unref(drafts)[slide.id].cta2Url, "") : ssrLooseEqual(unref(drafts)[slide.id].cta2Url, "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("settings.banner.noCta"))}</option><!--[-->`);
            ssrRenderList(unref(internalRoutes), (r) => {
              _push(`<option${ssrRenderAttr("value", r.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(drafts)[slide.id].cta2Url) ? ssrLooseContain(unref(drafts)[slide.id].cta2Url, r.value) : ssrLooseEqual(unref(drafts)[slide.id].cta2Url, r.value)) ? " selected" : ""}>${ssrInterpolate(r.label)}</option>`);
            });
            _push(`<!--]--></select>`);
          } else {
            _push(`<input${ssrRenderAttr("value", unref(drafts)[slide.id].cta2Url)} type="url" class="${ssrRenderClass(inputClass)}" placeholder="https://…" dir="ltr">`);
          }
          _push(`</div></div><div class="flex justify-end sm:col-span-2">`);
          _push(ssrRenderComponent(_component_UiButton, {
            size: "sm",
            loading: unref(busy) === slide.id,
            onClick: ($event) => saveSlide(slide.id)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("settings.banner.saveSlide"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("settings.banner.saveSlide")), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      });
      _push(`<!--]-->`);
      if (!unref(slides)?.length) {
        _push(ssrRenderComponent(_component_UiEmptyState, {
          title: unref(t)("settings.banner.emptyTitle"),
          description: unref(t)("settings.banner.emptyDescription")
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_AdminLandingContentCard, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/settings/banner.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=banner-CiIYoHDJ.mjs.map

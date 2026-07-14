import { _ as __nuxt_component_2$1 } from './Button-BMJ6Fmrr.mjs';
import { c as useRoute, f as useRouter, g as useSettings, a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_3$2 } from './CopyProductLink-BBAAg2-o.mjs';
import { defineComponent, withAsyncContext, computed, ref, reactive, watchEffect, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, isRef, withDirectives, createBlock, openBlock, Fragment, renderList, vModelSelect, vModelCheckbox, createCommentVNode, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { u as useToast } from './useToast-isk-SqHT.mjs';
import { u as useAuth } from './useAuth-R0TTiTcO.mjs';
import { Line } from 'vue-chartjs';
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { _ as __nuxt_component_2$2 } from './Modal-BZU919_X.mjs';
import { _ as __nuxt_component_3$1 } from './Input-Bp6KAjVT.mjs';
import { format } from 'date-fns';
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

const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "ProductStorefrontPanel",
  __ssrInlineRender: true,
  props: {
    product: {}
  },
  emits: ["updated"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const toast = useToast();
    const { canEdit } = useAuth();
    const productId = computed(() => props.product.id);
    const published = ref(!!props.product.published);
    const publishing = ref(false);
    async function togglePublish() {
      publishing.value = true;
      try {
        const res = await $fetch(`/api/products/${productId.value}/publish`, {
          method: "PUT",
          body: { published: !published.value }
        });
        published.value = res.published;
        toast.success(
          res.published ? t("products.publish.published") : t("products.publish.unpublished")
        );
        emit("updated");
      } catch (e) {
        toast.error(e?.data?.message || t("products.publish.failed"));
      } finally {
        publishing.value = false;
      }
    }
    const media = ref([...props.product.media || []]);
    const images = computed(() => media.value.filter((m) => m.kind === "image"));
    const documents = computed(() => media.value.filter((m) => m.kind === "document"));
    const uploading = ref(false);
    const dragOver = ref(false);
    const imageInput = ref();
    const pdfInput = ref();
    const brand = ref(props.product.brand || "");
    const specs = ref(
      Array.isArray(props.product.specs) ? [...props.product.specs] : []
    );
    function addSpec() {
      specs.value.push({ key: "", value: "" });
    }
    const relatedPicks = ref([]);
    const relatedSearch = ref("");
    const relatedResults = ref([]);
    const searching = ref(false);
    let searchTimer = null;
    watch(relatedSearch, (q) => {
      if (searchTimer) clearTimeout(searchTimer);
      if (!q.trim()) {
        relatedResults.value = [];
        return;
      }
      searchTimer = setTimeout(async () => {
        searching.value = true;
        try {
          const results = await $fetch("/api/products/search", {
            query: { q: q.trim(), limit: 8 }
          });
          relatedResults.value = results.filter(
            (r) => r.id !== productId.value && !relatedPicks.value.some((p) => p.id === r.id)
          );
        } finally {
          searching.value = false;
        }
      }, 250);
    });
    const saving = ref(false);
    async function saveStorefront() {
      saving.value = true;
      try {
        await $fetch(`/api/products/${productId.value}/storefront`, {
          method: "PUT",
          body: {
            brand: brand.value,
            specs: specs.value.filter((s) => s.key.trim()),
            relatedProducts: relatedPicks.value.map((p) => p.id)
          }
        });
        toast.success(t("products.storefront.saved"));
        emit("updated");
      } catch (e) {
        toast.error(e?.data?.message || t("products.storefront.saveFailed"));
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminCopyProductLink = __nuxt_component_3$2;
      const _component_UiButton = __nuxt_component_2$1;
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-6 py-4"><div class="flex items-center gap-3"><h2 class="text-lg font-medium text-gray-900">${ssrInterpolate(unref(t)("products.storefront.title"))}</h2><span class="${ssrRenderClass([unref(published) ? "bg-success-muted text-success" : "bg-gray-100 text-gray-500", "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"])}"><span class="${ssrRenderClass([unref(published) ? "bg-success" : "bg-gray-400", "h-1.5 w-1.5 rounded-full"])}"></span> ${ssrInterpolate(unref(published) ? unref(t)("products.publish.statusOn") : unref(t)("products.publish.statusOff"))}</span></div><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_AdminCopyProductLink, {
        slug: __props.product.slug,
        published: unref(published),
        size: "md",
        label: ""
      }, null, _parent));
      if (unref(canEdit)) {
        _push(ssrRenderComponent(_component_UiButton, {
          variant: unref(published) ? "outline" : "primary",
          size: "sm",
          loading: unref(publishing),
          onClick: togglePublish
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: unref(published) ? "lucide:globe-lock" : "lucide:globe",
                class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(published) ? unref(t)("products.publish.toggleOff") : unref(t)("products.publish.toggleOn"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: unref(published) ? "lucide:globe-lock" : "lucide:globe",
                  class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
                }, null, 8, ["name"]),
                createTextVNode(" " + toDisplayString(unref(published) ? unref(t)("products.publish.toggleOff") : unref(t)("products.publish.toggleOn")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="space-y-6 p-6"><section><h3 class="mb-3 text-sm font-semibold text-gray-900">${ssrInterpolate(unref(t)("products.media.gallery"))} <span class="font-normal text-gray-400">(${ssrInterpolate(unref(images).length)})</span></h3><div class="${ssrRenderClass([unref(dragOver) ? "border-cobalt-400 bg-cobalt-50/50" : "border-gray-200", "rounded-xl border-2 border-dashed p-4 transition-colors"])}">`);
      if (unref(images).length) {
        _push(`<div class="mb-3 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5"><!--[-->`);
        ssrRenderList(unref(images), (img, i) => {
          _push(`<div class="group relative aspect-square overflow-hidden rounded-lg border border-gray-200 bg-gray-50"><img${ssrRenderAttr("src", img.url)}${ssrRenderAttr("alt", img.alt || __props.product.name)} class="h-full w-full object-cover" loading="lazy">`);
          if (i === 0) {
            _push(`<span class="absolute top-1 rounded-full bg-cobalt-600 px-1.5 py-0.5 text-[10px] font-bold text-white ltr:left-1 rtl:right-1">${ssrInterpolate(unref(t)("products.media.cover"))}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(canEdit)) {
            _push(`<div class="absolute inset-0 flex items-center justify-center gap-1 bg-ink/50 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"><button type="button" class="rounded-md bg-white/90 p-1.5 text-gray-700 hover:bg-white disabled:opacity-40"${ssrIncludeBooleanAttr(i === 0) ? " disabled" : ""}${ssrRenderAttr("title", unref(t)("products.media.moveLeft"))}>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:arrow-left",
              class: "h-3.5 w-3.5 rtl:rotate-180"
            }, null, _parent));
            _push(`</button><button type="button" class="rounded-md bg-white/90 p-1.5 text-gray-700 hover:bg-white disabled:opacity-40"${ssrIncludeBooleanAttr(i === unref(images).length - 1) ? " disabled" : ""}${ssrRenderAttr("title", unref(t)("products.media.moveRight"))}>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:arrow-right",
              class: "h-3.5 w-3.5 rtl:rotate-180"
            }, null, _parent));
            _push(`</button><button type="button" class="rounded-md bg-white/90 p-1.5 text-red-600 hover:bg-white"${ssrRenderAttr("title", unref(t)("app.delete"))}>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:trash-2",
              class: "h-3.5 w-3.5"
            }, null, _parent));
            _push(`</button></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex flex-col items-center justify-center gap-2 py-4 text-center">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:image-plus",
        class: "h-6 w-6 text-gray-300"
      }, null, _parent));
      _push(`<p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("products.media.dropHint"))}</p>`);
      if (unref(canEdit)) {
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          size: "sm",
          loading: unref(uploading),
          onClick: ($event) => unref(imageInput)?.click()
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("products.media.browse"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("products.media.browse")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" multiple class="hidden"></div></div></section><section><h3 class="mb-3 text-sm font-semibold text-gray-900">${ssrInterpolate(unref(t)("products.media.documents"))} <span class="font-normal text-gray-400">(${ssrInterpolate(unref(documents).length)})</span></h3>`);
      if (unref(documents).length) {
        _push(`<ul class="mb-3 space-y-2"><!--[-->`);
        ssrRenderList(unref(documents), (doc) => {
          _push(`<li class="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50/60 px-3 py-2"><a${ssrRenderAttr("href", doc.url)} target="_blank" rel="noopener" class="flex min-w-0 items-center gap-2 text-sm text-gray-800 hover:text-cobalt-600">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:file-text",
            class: "h-4 w-4 shrink-0 text-red-500"
          }, null, _parent));
          _push(`<span class="truncate">${ssrInterpolate(doc.filename)}</span>`);
          if (doc.size) {
            _push(`<span class="shrink-0 text-xs text-gray-400">${ssrInterpolate((doc.size / 1024 / 1024).toFixed(1))} MB </span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</a>`);
          if (unref(canEdit)) {
            _push(`<button type="button" class="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"${ssrRenderAttr("title", unref(t)("app.delete"))}>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:trash-2",
              class: "h-4 w-4"
            }, null, _parent));
            _push(`</button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</li>`);
        });
        _push(`<!--]--></ul>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(canEdit)) {
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          size: "sm",
          loading: unref(uploading),
          onClick: ($event) => unref(pdfInput)?.click()
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:file-plus",
                class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("products.media.addPdf"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:file-plus",
                  class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("products.media.addPdf")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<input type="file" accept="application/pdf" multiple class="hidden"></section><section class="grid gap-6 md:grid-cols-2"><div><label class="mb-1.5 block text-sm font-semibold text-gray-900" for="sf-brand">${ssrInterpolate(unref(t)("products.storefront.brand"))}</label><input id="sf-brand"${ssrRenderAttr("value", unref(brand))} type="text"${ssrIncludeBooleanAttr(!unref(canEdit)) ? " disabled" : ""} class="h-9 w-full rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 disabled:bg-gray-50"${ssrRenderAttr("placeholder", unref(t)("products.storefront.brandPlaceholder"))}></div></section><section><div class="mb-3 flex items-center justify-between"><h3 class="text-sm font-semibold text-gray-900">${ssrInterpolate(unref(t)("products.storefront.specs"))}</h3>`);
      if (unref(canEdit)) {
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "ghost",
          size: "sm",
          onClick: addSpec
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:plus",
                class: "h-3.5 w-3.5 ltr:mr-1 rtl:ml-1"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("products.storefront.addSpec"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:plus",
                  class: "h-3.5 w-3.5 ltr:mr-1 rtl:ml-1"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("products.storefront.addSpec")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(specs).length === 0) {
        _push(`<p class="text-xs text-gray-400">${ssrInterpolate(unref(t)("products.storefront.noSpecs"))}</p>`);
      } else {
        _push(`<div class="space-y-2"><!--[-->`);
        ssrRenderList(unref(specs), (spec, i) => {
          _push(`<div class="flex items-center gap-2"><input${ssrRenderAttr("value", spec.key)} type="text"${ssrIncludeBooleanAttr(!unref(canEdit)) ? " disabled" : ""}${ssrRenderAttr("placeholder", unref(t)("products.storefront.specKey"))}${ssrRenderAttr("aria-label", unref(t)("products.storefront.specKey"))} class="h-9 w-1/3 rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 disabled:bg-gray-50"><input${ssrRenderAttr("value", spec.value)} type="text"${ssrIncludeBooleanAttr(!unref(canEdit)) ? " disabled" : ""}${ssrRenderAttr("placeholder", unref(t)("products.storefront.specValue"))}${ssrRenderAttr("aria-label", unref(t)("products.storefront.specValue"))} class="h-9 flex-1 rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 disabled:bg-gray-50">`);
          if (unref(canEdit)) {
            _push(`<button type="button" class="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"${ssrRenderAttr("title", unref(t)("app.delete"))}>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:x",
              class: "h-4 w-4"
            }, null, _parent));
            _push(`</button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</section><section><h3 class="mb-1.5 text-sm font-semibold text-gray-900">${ssrInterpolate(unref(t)("products.storefront.related"))}</h3><p class="mb-3 text-xs text-gray-500">${ssrInterpolate(unref(t)("products.storefront.relatedHint"))}</p>`);
      if (unref(relatedPicks).length) {
        _push(`<div class="mb-3 flex flex-wrap gap-2"><!--[-->`);
        ssrRenderList(unref(relatedPicks), (pick) => {
          _push(`<span class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700">${ssrInterpolate(pick.name)} `);
          if (unref(canEdit)) {
            _push(`<button type="button" class="text-gray-400 hover:text-red-600"${ssrRenderAttr("aria-label", `${unref(t)("app.delete")} ${pick.name}`)}>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:x",
              class: "h-3 w-3"
            }, null, _parent));
            _push(`</button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</span>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(canEdit)) {
        _push(`<div class="relative">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:search",
          class: "pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 ltr:left-3 rtl:right-3"
        }, null, _parent));
        _push(`<input${ssrRenderAttr("value", unref(relatedSearch))} type="search"${ssrRenderAttr("placeholder", unref(t)("products.storefront.searchProducts"))}${ssrRenderAttr("aria-label", unref(t)("products.storefront.searchProducts"))} class="h-9 w-full rounded-md border border-gray-200 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3">`);
        if (unref(relatedResults).length || unref(searching)) {
          _push(`<ul class="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-gray-100 bg-white py-1 shadow-lg">`);
          if (unref(searching)) {
            _push(`<li class="px-3 py-2 text-xs text-gray-400">${ssrInterpolate(unref(t)("app.loading"))}</li>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--[-->`);
          ssrRenderList(unref(relatedResults), (result) => {
            _push(`<li><button type="button" class="flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-gray-50"><span>${ssrInterpolate(result.name)}</span>`);
            if (result.sku) {
              _push(`<span class="font-mono text-xs text-gray-400">${ssrInterpolate(result.sku)}</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</button></li>`);
          });
          _push(`<!--]--></ul>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section>`);
      if (unref(canEdit)) {
        _push(`<div class="flex justify-end border-t border-gray-100 pt-4">`);
        _push(ssrRenderComponent(_component_UiButton, {
          loading: unref(saving),
          onClick: saveStorefront
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("products.storefront.save"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("products.storefront.save")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/ProductStorefrontPanel.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main$2, { __name: "AdminProductStorefrontPanel" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "PriceEvolutionChart",
  __ssrInlineRender: true,
  props: {
    productId: {},
    currencySymbol: {}
  },
  async setup(__props) {
    let __temp, __restore;
    Chart.register(
      CategoryScale,
      LinearScale,
      PointElement,
      LineElement,
      Title,
      Tooltip,
      Legend
    );
    const props = __props;
    const { data: priceData, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      () => `/api/products/${props.productId}/price-history`,
      "$9jue0glYU5"
    )), __temp = await __temp, __restore(), __temp);
    const chartData = computed(() => {
      if (!priceData.value) {
        return { labels: [], datasets: [] };
      }
      const colors = [
        "rgb(59, 130, 246)",
        // Blue
        "rgb(34, 197, 94)",
        // Green
        "rgb(249, 115, 22)",
        // Orange
        "rgb(168, 85, 247)",
        // Purple
        "rgb(236, 72, 153)",
        // Pink
        "rgb(20, 184, 166)"
        // Teal
      ];
      const datasets = [
        {
          label: "Selling Price",
          data: priceData.value.sellingPrice.data,
          borderColor: "rgb(239, 68, 68)",
          // Red
          backgroundColor: "rgba(239, 68, 68, 0.1)",
          tension: 0.3,
          fill: false,
          borderWidth: 2,
          pointRadius: 4
        },
        ...priceData.value.suppliers.map((supplier, index) => {
          const color = colors[index % colors.length] || "rgb(107, 114, 128)";
          return {
            label: `${supplier.supplierName} (Purchase)`,
            data: supplier.data,
            borderColor: color,
            backgroundColor: color.replace("rgb", "rgba").replace(")", ", 0.1)"),
            tension: 0.3,
            fill: false,
            borderWidth: 2,
            borderDash: [5, 5],
            pointRadius: 3
          };
        })
      ];
      return {
        labels: priceData.value.labels.map((date) => {
          const d = new Date(date);
          return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        }),
        datasets
      };
    });
    const chartOptions = computed(() => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: "index"
      },
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            usePointStyle: true,
            padding: 20
          }
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              return `${context.dataset.label}: ${context.parsed.y.toFixed(2)} ${props.currencySymbol}`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            callback: (value) => `${value} ${props.currencySymbol}`
          }
        }
      }
    }));
    const hasData = computed(() => {
      return priceData.value && (priceData.value.sellingPrice.data.length > 1 || priceData.value.suppliers.some((s) => s.data.length > 1));
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white rounded-lg border border-gray-200 shadow-sm p-6" }, _attrs))}><h2 class="text-lg font-medium text-gray-900 mb-4">Price Evolution</h2>`);
      if (unref(pending)) {
        _push(`<div class="flex justify-center py-8">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-6 w-6 animate-spin text-gray-400"
        }, null, _parent));
        _push(`</div>`);
      } else if (!unref(hasData)) {
        _push(`<div class="text-center py-8 text-gray-500">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:trending-up",
          class: "h-8 w-8 mx-auto mb-2 text-gray-300"
        }, null, _parent));
        _push(`<p>Not enough price history data to display the chart.</p><p class="text-sm mt-1">Price changes will be tracked over time.</p></div>`);
      } else {
        _push(`<div class="h-64">`);
        _push(ssrRenderComponent(unref(Line), {
          data: unref(chartData),
          options: unref(chartOptions)
        }, null, _parent));
        _push(`</div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/charts/PriceEvolutionChart.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_3 = Object.assign(_sfc_main$1, { __name: "ChartsPriceEvolutionChart" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const router = useRouter();
    const toast = useToast();
    const { currencySymbol } = useSettings();
    const { t } = useI18n();
    const productId = route.params.id;
    const {
      data: product,
      pending,
      refresh,
      error
    } = ([__temp, __restore] = withAsyncContext(() => useFetch(`/api/products/${productId}`, "$xa7Wc2Ennr")), __temp = await __temp, __restore(), __temp);
    const suppliersList = computed(() => product.value?.productSuppliers || []);
    const variantsList = computed(() => product.value?.variants || []);
    const bestSupplier = computed(() => {
      if (!product.value?.bestSupplierId) return null;
      return suppliersList.value.find(
        (s) => s.supplierId === product.value?.bestSupplierId
      );
    });
    const isAddSupplierModalOpen = ref(false);
    const isEditSupplierModalOpen = ref(false);
    const isHistoryModalOpen = ref(false);
    const isVariantSupplierModalOpen = ref(false);
    const selectedSupplierPrice = ref(null);
    const supplierForm = reactive({
      supplierId: "",
      price: 0,
      minQuantity: 1,
      leadTimeDays: 0,
      supplierSku: "",
      purchaseUrl: "",
      isPreferred: false
    });
    const { data: allSuppliers } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/suppliers", "$TfbvOeHTtl")), __temp = await __temp, __restore(), __temp);
    const variantSupplierAvailability = ref({});
    watchEffect(() => {
      if (!product.value) return;
      const availability = {};
      for (const variant of variantsList.value) {
        if (!availability[variant.id]) {
          availability[variant.id] = {};
        }
        for (const sp of suppliersList.value) {
          const isExcluded = sp.variantExclusions?.some(
            (e) => e.variantId === variant.id
          );
          availability[variant.id][sp.id] = !isExcluded;
        }
      }
      variantSupplierAvailability.value = availability;
    });
    function openAddSupplierModal() {
      resetSupplierForm();
      isAddSupplierModalOpen.value = true;
    }
    function openVariantSupplierModal() {
      isVariantSupplierModalOpen.value = true;
    }
    function resetSupplierForm() {
      Object.assign(supplierForm, {
        supplierId: "",
        price: 0,
        minQuantity: 1,
        leadTimeDays: 0,
        supplierSku: "",
        purchaseUrl: "",
        isPreferred: false
      });
      selectedSupplierPrice.value = null;
    }
    async function saveSupplier() {
      try {
        const url = selectedSupplierPrice.value ? `/api/products/${productId}/suppliers/${selectedSupplierPrice.value.supplierId}` : `/api/products/${productId}/suppliers`;
        const method = selectedSupplierPrice.value ? "PUT" : "POST";
        await $fetch(url, {
          method,
          body: supplierForm
        });
        toast.success(
          selectedSupplierPrice.value ? "Supplier updated" : "Supplier added",
          "The supplier information has been saved."
        );
        isAddSupplierModalOpen.value = false;
        isEditSupplierModalOpen.value = false;
        refresh();
      } catch (err) {
        console.error(err);
        toast.error(
          "Error",
          err.data?.statusMessage || "Failed to save supplier information."
        );
      }
    }
    async function toggleVariantSupplier(variantId, supplierPriceId, currentValue) {
      try {
        await $fetch(`/api/products/${productId}/variant-suppliers`, {
          method: "POST",
          body: {
            variantId,
            supplierPriceId,
            exclude: currentValue
            // If currently available, we want to exclude it
          }
        });
        if (variantSupplierAvailability.value[variantId]) {
          variantSupplierAvailability.value[variantId][supplierPriceId] = !currentValue;
        }
        toast.success("Updated", "Variant supplier availability updated.");
      } catch (err) {
        toast.error("Error", "Failed to update variant supplier availability.");
      }
    }
    function formatDate(date) {
      if (!date) return "-";
      return format(new Date(date), "MMM d, yyyy HH:mm");
    }
    function isBestPrice(sp) {
      return product.value?.bestSupplierId === sp.supplierId;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = __nuxt_component_2$1;
      const _component_Icon = __nuxt_component_0$1;
      const _component_AdminProductStorefrontPanel = __nuxt_component_2;
      const _component_ChartsPriceEvolutionChart = __nuxt_component_3;
      const _component_UiModal = __nuxt_component_2$2;
      const _component_UiInput = __nuxt_component_3$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center justify-between"><div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "ghost",
        size: "icon",
        onClick: ($event) => unref(router).back()
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:arrow-left",
              class: "h-5 w-5"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:arrow-left",
                class: "h-5 w-5"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div><h1 class="text-2xl font-semibold tracking-tight text-gray-900">${ssrInterpolate(unref(product)?.name)}</h1><p class="text-sm text-gray-500 flex items-center gap-2"><span class="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-xs">${ssrInterpolate(unref(product)?.sku || unref(t)("products.no_sku"))}</span>`);
      if (unref(product)?.category) {
        _push(`<span class="text-gray-400">•</span>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(product)?.category) {
        _push(`<span>${ssrInterpolate(unref(product).category.name)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</p></div></div><div class="flex gap-2">`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "outline",
        onClick: ($event) => unref(router).push("/admin/products")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("products.back_to_products"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("products.back_to_products")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if (unref(pending)) {
        _push(`<div class="flex justify-center py-12">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-8 w-8 animate-spin text-gray-400"
        }, null, _parent));
        _push(`</div>`);
      } else if (unref(error)) {
        _push(`<div class="text-center py-12 text-red-600"><p>${ssrInterpolate(unref(t)("products.error_loading_product"))}: ${ssrInterpolate(unref(error).message)}</p>`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          class: "mt-4",
          onClick: unref(refresh)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("products.retry"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("products.retry")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="grid grid-cols-1 lg:grid-cols-3 gap-6"><div class="lg:col-span-2 space-y-6"><div class="bg-white rounded-lg border border-gray-200 shadow-sm p-6"><h2 class="text-lg font-medium text-gray-900 mb-4">${ssrInterpolate(unref(t)("products.general_information"))}</h2><div class="grid grid-cols-2 gap-6"><div><label class="block text-sm font-medium text-gray-500">${ssrInterpolate(unref(t)("app.description"))}</label><p class="mt-1 text-sm text-gray-900">${ssrInterpolate(unref(product)?.description || unref(t)("products.no_description"))}</p></div><div><label class="block text-sm font-medium text-gray-500">${ssrInterpolate(unref(t)("products.barcode"))}</label><p class="mt-1 text-sm text-gray-900 font-mono">${ssrInterpolate(unref(product)?.barcode || "—")}</p></div><div><label class="block text-sm font-medium text-gray-500">${ssrInterpolate(unref(t)("products.stock"))}</label><p class="mt-1 text-sm text-gray-900">${ssrInterpolate(unref(product)?.stockQuantity)} ${ssrInterpolate(unref(product)?.unit)}</p></div><div><label class="block text-sm font-medium text-gray-500">${ssrInterpolate(unref(t)("products.tax"))}</label><p class="mt-1 text-sm text-gray-900">${ssrInterpolate(unref(product)?.tax?.name || "—")} (${ssrInterpolate((unref(product)?.tax?.rate || 0) * 100)}%) </p></div></div></div>`);
        if (unref(product)) {
          _push(ssrRenderComponent(_component_AdminProductStorefrontPanel, {
            key: unref(product).id,
            product: unref(product),
            onUpdated: unref(refresh)
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        if (unref(variantsList).length) {
          _push(`<div class="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden"><div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center"><h2 class="text-lg font-medium text-gray-900">${ssrInterpolate(unref(t)("products.variants"))} <span class="text-sm font-normal text-gray-500 ml-2">(${ssrInterpolate(unref(variantsList).length)})</span></h2>`);
          if (unref(suppliersList).length > 0) {
            _push(ssrRenderComponent(_component_UiButton, {
              size: "sm",
              variant: "outline",
              onClick: openVariantSupplierModal
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_Icon, {
                    name: "lucide:settings-2",
                    class: "h-4 w-4 mr-2"
                  }, null, _parent2, _scopeId));
                  _push2(` ${ssrInterpolate(unref(t)("products.supplier_availability"))}`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:settings-2",
                      class: "h-4 w-4 mr-2"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("products.supplier_availability")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="bg-gray-50 border-b border-gray-200"><tr><th class="px-6 py-3 font-medium text-gray-500">${ssrInterpolate(unref(t)("app.name"))}</th><th class="px-6 py-3 font-medium text-gray-500">${ssrInterpolate(unref(t)("products.sku"))}</th><th class="px-6 py-3 font-medium text-gray-500">${ssrInterpolate(unref(t)("products.barcode"))}</th><th class="px-6 py-3 font-medium text-gray-500 text-right">${ssrInterpolate(unref(t)("products.cost"))}</th><th class="px-6 py-3 font-medium text-gray-500 text-right">${ssrInterpolate(unref(t)("products.price"))}</th><th class="px-6 py-3 font-medium text-gray-500 text-right">${ssrInterpolate(unref(t)("products.stock"))}</th></tr></thead><tbody class="divide-y divide-gray-100"><!--[-->`);
          ssrRenderList(unref(variantsList), (variant) => {
            _push(`<tr class="hover:bg-gray-50"><td class="px-6 py-3 font-medium text-gray-900">${ssrInterpolate(variant.name)}</td><td class="px-6 py-3 font-mono text-gray-500 text-xs">${ssrInterpolate(variant.sku || "—")}</td><td class="px-6 py-3 font-mono text-gray-500 text-xs">${ssrInterpolate(variant.barcode || "—")}</td><td class="px-6 py-3 text-right text-gray-500">${ssrInterpolate(variant.costPrice?.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</td><td class="px-6 py-3 text-right font-medium">${ssrInterpolate(variant.price.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</td><td class="px-6 py-3 text-right"><span class="${ssrRenderClass([
              "px-2 py-0.5 rounded-full text-xs font-medium",
              (variant.stockQuantity || 0) <= (variant.stockMin || 0) ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
            ])}">${ssrInterpolate(variant.stockQuantity)}</span></td></tr>`);
          });
          _push(`<!--]--></tbody></table></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden"><div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center"><h2 class="text-lg font-medium text-gray-900">${ssrInterpolate(unref(t)("products.suppliers"))}</h2>`);
        _push(ssrRenderComponent(_component_UiButton, {
          size: "sm",
          onClick: openAddSupplierModal
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:plus",
                class: "h-4 w-4 mr-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("products.add_supplier"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:plus",
                  class: "h-4 w-4 mr-2"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("products.add_supplier")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
        if (unref(suppliersList).length === 0) {
          _push(`<div class="p-8 text-center text-gray-500">${ssrInterpolate(unref(t)("products.no_suppliers_yet"))}</div>`);
        } else {
          _push(`<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="bg-gray-50 border-b border-gray-200"><tr><th class="px-6 py-3 font-medium text-gray-500">${ssrInterpolate(unref(t)("products.supplier"))}</th><th class="px-6 py-3 font-medium text-gray-500">${ssrInterpolate(unref(t)("products.sku"))}</th><th class="px-6 py-3 font-medium text-gray-500 text-right">${ssrInterpolate(unref(t)("products.price"))}</th><th class="px-6 py-3 font-medium text-gray-500 text-right">${ssrInterpolate(unref(t)("products.min_qty"))}</th><th class="px-6 py-3 font-medium text-gray-500">${ssrInterpolate(unref(t)("products.link"))}</th><th class="px-6 py-3 font-medium text-gray-500 w-24"></th></tr></thead><tbody class="divide-y divide-gray-100"><!--[-->`);
          ssrRenderList(unref(suppliersList), (sp) => {
            _push(`<tr class="hover:bg-gray-50"><td class="px-6 py-3"><div class="flex items-center gap-2"><span class="font-medium text-gray-900">${ssrInterpolate(sp.supplier.name)}</span>`);
            if (isBestPrice(sp)) {
              _push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">`);
              _push(ssrRenderComponent(_component_Icon, {
                name: "lucide:trophy",
                class: "h-3 w-3 mr-1"
              }, null, _parent));
              _push(` ${ssrInterpolate(unref(t)("products.best_price"))}</span>`);
            } else {
              _push(`<!---->`);
            }
            if (sp.isPreferred) {
              _push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">${ssrInterpolate(unref(t)("products.preferred"))}</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
            if (sp.leadTimeDays) {
              _push(`<div class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(unref(t)("products.lead_time"))}: ${ssrInterpolate(sp.leadTimeDays)} ${ssrInterpolate(unref(t)("products.days"))}</div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</td><td class="px-6 py-3 font-mono text-gray-500 text-xs">${ssrInterpolate(sp.supplierSku || "—")}</td><td class="px-6 py-3 text-right"><span class="${ssrRenderClass([
              "font-medium",
              isBestPrice(sp) ? "text-green-600" : "text-gray-900"
            ])}">${ssrInterpolate(sp.price.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</span></td><td class="px-6 py-3 text-right text-gray-500">${ssrInterpolate(sp.minQuantity)}</td><td class="px-6 py-3">`);
            if (sp.purchaseUrl) {
              _push(`<a${ssrRenderAttr("href", sp.purchaseUrl)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-primary-600 hover:text-primary-800 transition-colors">`);
              _push(ssrRenderComponent(_component_Icon, {
                name: "lucide:external-link",
                class: "h-4 w-4"
              }, null, _parent));
              _push(`<span class="text-xs">${ssrInterpolate(unref(t)("products.order"))}</span></a>`);
            } else {
              _push(`<span class="text-gray-400 text-xs">—</span>`);
            }
            _push(`</td><td class="px-6 py-3"><div class="flex justify-end gap-2"><button class="text-gray-400 hover:text-primary-600 transition-colors" title="Price History">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:history",
              class: "h-4 w-4"
            }, null, _parent));
            _push(`</button><button class="text-gray-400 hover:text-gray-900 transition-colors" title="Edit">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:pencil",
              class: "h-4 w-4"
            }, null, _parent));
            _push(`</button><button class="text-gray-400 hover:text-red-600 transition-colors" title="Remove">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:trash-2",
              class: "h-4 w-4"
            }, null, _parent));
            _push(`</button></div></td></tr>`);
          });
          _push(`<!--]--></tbody></table></div>`);
        }
        _push(`</div>`);
        if (unref(suppliersList).length > 0) {
          _push(ssrRenderComponent(_component_ChartsPriceEvolutionChart, {
            "product-id": unref(productId),
            "currency-symbol": unref(currencySymbol)
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="space-y-6"><div class="bg-white rounded-lg border border-gray-200 shadow-sm p-6"><h2 class="text-lg font-medium text-gray-900 mb-4">${ssrInterpolate(unref(t)("products.pricing"))}</h2><div class="space-y-4"><div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-500">${ssrInterpolate(unref(t)("products.cost_price"))}</span><span class="font-medium">${ssrInterpolate(unref(product)?.costPrice?.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</span></div><div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-500">${ssrInterpolate(unref(t)("products.margin"))}</span><span class="font-medium">${ssrInterpolate(unref(product)?.marginPercent)}%</span></div><div class="flex justify-between items-center py-2"><span class="text-sm text-gray-900 font-medium">${ssrInterpolate(unref(t)("products.selling_price"))}</span><span class="text-lg font-bold text-primary-600">${ssrInterpolate(unref(product)?.sellingPrice?.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</span></div></div></div>`);
        if (unref(bestSupplier)) {
          _push(`<div class="bg-green-50 rounded-lg border border-green-200 shadow-sm p-6"><div class="flex items-center gap-2 mb-4">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:trophy",
            class: "h-5 w-5 text-green-600"
          }, null, _parent));
          _push(`<h2 class="text-lg font-medium text-green-900">${ssrInterpolate(unref(t)("products.best_supplier_price"))}</h2></div><div class="space-y-3"><div class="flex justify-between items-center"><span class="text-sm text-green-700">${ssrInterpolate(unref(t)("products.supplier"))}</span><span class="font-medium text-green-900">${ssrInterpolate(unref(bestSupplier).supplier.name)}</span></div><div class="flex justify-between items-center"><span class="text-sm text-green-700">${ssrInterpolate(unref(t)("products.price"))}</span><span class="text-xl font-bold text-green-600">${ssrInterpolate(unref(bestSupplier).price.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</span></div>`);
          if (unref(bestSupplier).leadTimeDays) {
            _push(`<div class="flex justify-between items-center"><span class="text-sm text-green-700">${ssrInterpolate(unref(t)("products.lead_time"))}</span><span class="font-medium text-green-900">${ssrInterpolate(unref(bestSupplier).leadTimeDays)} ${ssrInterpolate(unref(t)("products.days"))}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(bestSupplier).purchaseUrl) {
            _push(`<a${ssrRenderAttr("href", unref(bestSupplier).purchaseUrl)} target="_blank" rel="noopener noreferrer" class="mt-4 w-full inline-flex justify-center items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:shopping-cart",
              class: "h-4 w-4"
            }, null, _parent));
            _push(` ${ssrInterpolate(unref(t)("products.order_from_supplier"))}</a>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="bg-white rounded-lg border border-gray-200 shadow-sm p-6"><h2 class="text-lg font-medium text-gray-900 mb-4">${ssrInterpolate(unref(t)("products.stock_summary"))}</h2><div class="space-y-3"><div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-500">${ssrInterpolate(unref(t)("products.product_stock"))}</span><span class="font-medium">${ssrInterpolate(unref(product)?.stockQuantity)} ${ssrInterpolate(unref(product)?.unit)}</span></div>`);
        if (unref(variantsList).length > 0) {
          _push(`<div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-500">${ssrInterpolate(unref(t)("products.total_variants_stock"))}</span><span class="font-medium">${ssrInterpolate(unref(variantsList).reduce(
            (sum, v) => sum + (v.stockQuantity || 0),
            0
          ))}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex justify-between items-center py-2"><span class="text-sm text-gray-500">${ssrInterpolate(unref(t)("products.min_stock_alert"))}</span><span class="font-medium">${ssrInterpolate(unref(product)?.stockMin)}</span></div></div></div></div></div>`);
      }
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isAddSupplierModalOpen),
        "onUpdate:open": ($event) => isRef(isAddSupplierModalOpen) ? isAddSupplierModalOpen.value = $event : null,
        title: unref(t)("products.add_supplier")
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "outline",
              onClick: ($event) => isAddSupplierModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("app.cancel"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiButton, { onClick: saveSupplier }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("products.add_supplier"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("products.add_supplier")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                variant: "outline",
                onClick: ($event) => isAddSupplierModalOpen.value = false
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                ]),
                _: 1
              }, 8, ["onClick"]),
              createVNode(_component_UiButton, { onClick: saveSupplier }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("products.add_supplier")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("products.supplier"))}</label><select class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"${_scopeId}><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray(unref(supplierForm).supplierId) ? ssrLooseContain(unref(supplierForm).supplierId, "") : ssrLooseEqual(unref(supplierForm).supplierId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.select_supplier"))}</option><!--[-->`);
            ssrRenderList(unref(allSuppliers), (s) => {
              _push2(`<option${ssrRenderAttr("value", s.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(supplierForm).supplierId) ? ssrLooseContain(unref(supplierForm).supplierId, s.id) : ssrLooseEqual(unref(supplierForm).supplierId, s.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(s.name)}</option>`);
            });
            _push2(`<!--]--></select></div><div class="grid grid-cols-2 gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).price,
              "onUpdate:modelValue": ($event) => unref(supplierForm).price = $event,
              type: "number",
              label: unref(t)("products.purchase_price"),
              step: "0.01",
              min: 0
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).minQuantity,
              "onUpdate:modelValue": ($event) => unref(supplierForm).minQuantity = $event,
              type: "number",
              label: unref(t)("products.min_quantity"),
              min: 1
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="grid grid-cols-2 gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).supplierSku,
              "onUpdate:modelValue": ($event) => unref(supplierForm).supplierSku = $event,
              label: unref(t)("products.supplier_sku"),
              placeholder: unref(t)("products.supplier_sku_optional")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).leadTimeDays,
              "onUpdate:modelValue": ($event) => unref(supplierForm).leadTimeDays = $event,
              type: "number",
              label: unref(t)("products.lead_time_days"),
              min: 0
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).purchaseUrl,
              "onUpdate:modelValue": ($event) => unref(supplierForm).purchaseUrl = $event,
              label: unref(t)("products.purchase_url"),
              placeholder: unref(t)("products.purchase_url_placeholder")
            }, null, _parent2, _scopeId));
            _push2(`<div class="flex items-center gap-2"${_scopeId}><input id="isPreferred"${ssrIncludeBooleanAttr(Array.isArray(unref(supplierForm).isPreferred) ? ssrLooseContain(unref(supplierForm).isPreferred, null) : unref(supplierForm).isPreferred) ? " checked" : ""} type="checkbox" class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"${_scopeId}><label for="isPreferred" class="text-sm text-gray-700"${_scopeId}>${ssrInterpolate(unref(t)("products.preferred_supplier"))}</label></div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                createVNode("div", null, [
                  createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, toDisplayString(unref(t)("products.supplier")), 1),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(supplierForm).supplierId = $event,
                    class: "w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  }, [
                    createVNode("option", {
                      value: "",
                      disabled: ""
                    }, toDisplayString(unref(t)("products.select_supplier")), 1),
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(allSuppliers), (s) => {
                      return openBlock(), createBlock("option", {
                        key: s.id,
                        value: s.id
                      }, toDisplayString(s.name), 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(supplierForm).supplierId]
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                  createVNode(_component_UiInput, {
                    modelValue: unref(supplierForm).price,
                    "onUpdate:modelValue": ($event) => unref(supplierForm).price = $event,
                    type: "number",
                    label: unref(t)("products.purchase_price"),
                    step: "0.01",
                    min: 0
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(supplierForm).minQuantity,
                    "onUpdate:modelValue": ($event) => unref(supplierForm).minQuantity = $event,
                    type: "number",
                    label: unref(t)("products.min_quantity"),
                    min: 1
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                  createVNode(_component_UiInput, {
                    modelValue: unref(supplierForm).supplierSku,
                    "onUpdate:modelValue": ($event) => unref(supplierForm).supplierSku = $event,
                    label: unref(t)("products.supplier_sku"),
                    placeholder: unref(t)("products.supplier_sku_optional")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder"]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(supplierForm).leadTimeDays,
                    "onUpdate:modelValue": ($event) => unref(supplierForm).leadTimeDays = $event,
                    type: "number",
                    label: unref(t)("products.lead_time_days"),
                    min: 0
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                ]),
                createVNode(_component_UiInput, {
                  modelValue: unref(supplierForm).purchaseUrl,
                  "onUpdate:modelValue": ($event) => unref(supplierForm).purchaseUrl = $event,
                  label: unref(t)("products.purchase_url"),
                  placeholder: unref(t)("products.purchase_url_placeholder")
                }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder"]),
                createVNode("div", { class: "flex items-center gap-2" }, [
                  withDirectives(createVNode("input", {
                    id: "isPreferred",
                    "onUpdate:modelValue": ($event) => unref(supplierForm).isPreferred = $event,
                    type: "checkbox",
                    class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelCheckbox, unref(supplierForm).isPreferred]
                  ]),
                  createVNode("label", {
                    for: "isPreferred",
                    class: "text-sm text-gray-700"
                  }, toDisplayString(unref(t)("products.preferred_supplier")), 1)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isEditSupplierModalOpen),
        "onUpdate:open": ($event) => isRef(isEditSupplierModalOpen) ? isEditSupplierModalOpen.value = $event : null,
        title: unref(t)("products.edit_supplier_price")
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "outline",
              onClick: ($event) => isEditSupplierModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("app.cancel"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiButton, { onClick: saveSupplier }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("products.save_changes"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("products.save_changes")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                variant: "outline",
                onClick: ($event) => isEditSupplierModalOpen.value = false
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                ]),
                _: 1
              }, 8, ["onClick"]),
              createVNode(_component_UiButton, { onClick: saveSupplier }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("products.save_changes")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}><div class="grid grid-cols-2 gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).price,
              "onUpdate:modelValue": ($event) => unref(supplierForm).price = $event,
              type: "number",
              label: unref(t)("products.purchase_price"),
              step: "0.01",
              min: 0
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).minQuantity,
              "onUpdate:modelValue": ($event) => unref(supplierForm).minQuantity = $event,
              type: "number",
              label: unref(t)("products.min_quantity"),
              min: 1
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="grid grid-cols-2 gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).supplierSku,
              "onUpdate:modelValue": ($event) => unref(supplierForm).supplierSku = $event,
              label: unref(t)("products.supplier_sku"),
              placeholder: unref(t)("products.supplier_sku_optional")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).leadTimeDays,
              "onUpdate:modelValue": ($event) => unref(supplierForm).leadTimeDays = $event,
              type: "number",
              label: unref(t)("products.lead_time_days"),
              min: 0
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(supplierForm).purchaseUrl,
              "onUpdate:modelValue": ($event) => unref(supplierForm).purchaseUrl = $event,
              label: unref(t)("products.purchase_url"),
              placeholder: unref(t)("products.purchase_url_placeholder")
            }, null, _parent2, _scopeId));
            _push2(`<div class="flex items-center gap-2"${_scopeId}><input id="isPreferredEdit"${ssrIncludeBooleanAttr(Array.isArray(unref(supplierForm).isPreferred) ? ssrLooseContain(unref(supplierForm).isPreferred, null) : unref(supplierForm).isPreferred) ? " checked" : ""} type="checkbox" class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"${_scopeId}><label for="isPreferredEdit" class="text-sm text-gray-700"${_scopeId}>${ssrInterpolate(unref(t)("products.preferred_supplier"))}</label></div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                  createVNode(_component_UiInput, {
                    modelValue: unref(supplierForm).price,
                    "onUpdate:modelValue": ($event) => unref(supplierForm).price = $event,
                    type: "number",
                    label: unref(t)("products.purchase_price"),
                    step: "0.01",
                    min: 0
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "label"]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(supplierForm).minQuantity,
                    "onUpdate:modelValue": ($event) => unref(supplierForm).minQuantity = $event,
                    type: "number",
                    label: unref(t)("products.min_quantity"),
                    min: 1
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                  createVNode(_component_UiInput, {
                    modelValue: unref(supplierForm).supplierSku,
                    "onUpdate:modelValue": ($event) => unref(supplierForm).supplierSku = $event,
                    label: unref(t)("products.supplier_sku"),
                    placeholder: unref(t)("products.supplier_sku_optional")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder"]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(supplierForm).leadTimeDays,
                    "onUpdate:modelValue": ($event) => unref(supplierForm).leadTimeDays = $event,
                    type: "number",
                    label: unref(t)("products.lead_time_days"),
                    min: 0
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                ]),
                createVNode(_component_UiInput, {
                  modelValue: unref(supplierForm).purchaseUrl,
                  "onUpdate:modelValue": ($event) => unref(supplierForm).purchaseUrl = $event,
                  label: unref(t)("products.purchase_url"),
                  placeholder: unref(t)("products.purchase_url_placeholder")
                }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder"]),
                createVNode("div", { class: "flex items-center gap-2" }, [
                  withDirectives(createVNode("input", {
                    id: "isPreferredEdit",
                    "onUpdate:modelValue": ($event) => unref(supplierForm).isPreferred = $event,
                    type: "checkbox",
                    class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelCheckbox, unref(supplierForm).isPreferred]
                  ]),
                  createVNode("label", {
                    for: "isPreferredEdit",
                    class: "text-sm text-gray-700"
                  }, toDisplayString(unref(t)("products.preferred_supplier")), 1)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isHistoryModalOpen),
        "onUpdate:open": ($event) => isRef(isHistoryModalOpen) ? isHistoryModalOpen.value = $event : null,
        title: unref(t)("products.price_history")
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              onClick: ($event) => isHistoryModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("app.close"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("app.close")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                onClick: ($event) => isHistoryModalOpen.value = false
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("app.close")), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(selectedSupplierPrice)) {
              _push2(`<div class="space-y-4"${_scopeId}><div class="flex justify-between items-center mb-4"${_scopeId}><h3 class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(unref(selectedSupplierPrice).supplier.name)}</h3><span class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("products.current"))}: ${ssrInterpolate(unref(selectedSupplierPrice).price.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</span></div><div class="max-h-60 overflow-y-auto border rounded-md"${_scopeId}><table class="w-full text-sm text-left"${_scopeId}><thead class="bg-gray-50 sticky top-0"${_scopeId}><tr${_scopeId}><th class="px-4 py-2 font-medium text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("app.date"))}</th><th class="px-4 py-2 font-medium text-gray-500 text-right"${_scopeId}>${ssrInterpolate(unref(t)("products.price"))}</th></tr></thead><tbody class="divide-y divide-gray-100"${_scopeId}><!--[-->`);
              ssrRenderList(unref(selectedSupplierPrice).priceHistory, (history) => {
                _push2(`<tr${_scopeId}><td class="px-4 py-2 text-gray-600"${_scopeId}>${ssrInterpolate(formatDate(history.createdAt))}</td><td class="px-4 py-2 text-right font-medium"${_scopeId}>${ssrInterpolate(history.price.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</td></tr>`);
              });
              _push2(`<!--]-->`);
              if (!unref(selectedSupplierPrice).priceHistory?.length) {
                _push2(`<tr${_scopeId}><td colspan="2" class="px-4 py-4 text-center text-gray-400"${_scopeId}>${ssrInterpolate(unref(t)("products.no_history"))}</td></tr>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</tbody></table></div></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              unref(selectedSupplierPrice) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "space-y-4"
              }, [
                createVNode("div", { class: "flex justify-between items-center mb-4" }, [
                  createVNode("h3", { class: "font-medium text-gray-900" }, toDisplayString(unref(selectedSupplierPrice).supplier.name), 1),
                  createVNode("span", { class: "text-sm text-gray-500" }, toDisplayString(unref(t)("products.current")) + ": " + toDisplayString(unref(selectedSupplierPrice).price.toFixed(2)) + " " + toDisplayString(unref(currencySymbol)), 1)
                ]),
                createVNode("div", { class: "max-h-60 overflow-y-auto border rounded-md" }, [
                  createVNode("table", { class: "w-full text-sm text-left" }, [
                    createVNode("thead", { class: "bg-gray-50 sticky top-0" }, [
                      createVNode("tr", null, [
                        createVNode("th", { class: "px-4 py-2 font-medium text-gray-500" }, toDisplayString(unref(t)("app.date")), 1),
                        createVNode("th", { class: "px-4 py-2 font-medium text-gray-500 text-right" }, toDisplayString(unref(t)("products.price")), 1)
                      ])
                    ]),
                    createVNode("tbody", { class: "divide-y divide-gray-100" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(selectedSupplierPrice).priceHistory, (history) => {
                        return openBlock(), createBlock("tr", {
                          key: history.id
                        }, [
                          createVNode("td", { class: "px-4 py-2 text-gray-600" }, toDisplayString(formatDate(history.createdAt)), 1),
                          createVNode("td", { class: "px-4 py-2 text-right font-medium" }, toDisplayString(history.price.toFixed(2)) + " " + toDisplayString(unref(currencySymbol)), 1)
                        ]);
                      }), 128)),
                      !unref(selectedSupplierPrice).priceHistory?.length ? (openBlock(), createBlock("tr", { key: 0 }, [
                        createVNode("td", {
                          colspan: "2",
                          class: "px-4 py-4 text-center text-gray-400"
                        }, toDisplayString(unref(t)("products.no_history")), 1)
                      ])) : createCommentVNode("", true)
                    ])
                  ])
                ])
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isVariantSupplierModalOpen),
        "onUpdate:open": ($event) => isRef(isVariantSupplierModalOpen) ? isVariantSupplierModalOpen.value = $event : null,
        title: unref(t)("products.variant_supplier_availability"),
        size: "lg"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              onClick: ($event) => isVariantSupplierModalOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("app.close"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("app.close")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                onClick: ($event) => isVariantSupplierModalOpen.value = false
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("app.close")), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}><p class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("products.variant_supplier_description"))}</p><div class="overflow-x-auto border rounded-lg"${_scopeId}><table class="w-full text-sm"${_scopeId}><thead class="bg-gray-50 border-b"${_scopeId}><tr${_scopeId}><th class="px-4 py-3 text-left font-medium text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("products.variant"))}</th><!--[-->`);
            ssrRenderList(unref(suppliersList), (sp) => {
              _push2(`<th class="px-4 py-3 text-center font-medium text-gray-500 min-w-[120px]"${_scopeId}>${ssrInterpolate(sp.supplier.name)}</th>`);
            });
            _push2(`<!--]--></tr></thead><tbody class="divide-y divide-gray-100"${_scopeId}><!--[-->`);
            ssrRenderList(unref(variantsList), (variant) => {
              _push2(`<tr class="hover:bg-gray-50"${_scopeId}><td class="px-4 py-3 font-medium text-gray-900"${_scopeId}>${ssrInterpolate(variant.name)}</td><!--[-->`);
              ssrRenderList(unref(suppliersList), (sp) => {
                _push2(`<td class="px-4 py-3 text-center"${_scopeId}><input type="checkbox"${ssrIncludeBooleanAttr(
                  unref(variantSupplierAvailability)[variant.id]?.[sp.id] ?? true
                ) ? " checked" : ""} class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"${_scopeId}></td>`);
              });
              _push2(`<!--]--></tr>`);
            });
            _push2(`<!--]--></tbody></table></div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(unref(t)("products.variant_supplier_description")), 1),
                createVNode("div", { class: "overflow-x-auto border rounded-lg" }, [
                  createVNode("table", { class: "w-full text-sm" }, [
                    createVNode("thead", { class: "bg-gray-50 border-b" }, [
                      createVNode("tr", null, [
                        createVNode("th", { class: "px-4 py-3 text-left font-medium text-gray-500" }, toDisplayString(unref(t)("products.variant")), 1),
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(suppliersList), (sp) => {
                          return openBlock(), createBlock("th", {
                            key: sp.id,
                            class: "px-4 py-3 text-center font-medium text-gray-500 min-w-[120px]"
                          }, toDisplayString(sp.supplier.name), 1);
                        }), 128))
                      ])
                    ]),
                    createVNode("tbody", { class: "divide-y divide-gray-100" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(variantsList), (variant) => {
                        return openBlock(), createBlock("tr", {
                          key: variant.id,
                          class: "hover:bg-gray-50"
                        }, [
                          createVNode("td", { class: "px-4 py-3 font-medium text-gray-900" }, toDisplayString(variant.name), 1),
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(suppliersList), (sp) => {
                            return openBlock(), createBlock("td", {
                              key: sp.id,
                              class: "px-4 py-3 text-center"
                            }, [
                              createVNode("input", {
                                type: "checkbox",
                                checked: unref(variantSupplierAvailability)[variant.id]?.[sp.id] ?? true,
                                class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500",
                                onChange: ($event) => toggleVariantSupplier(
                                  variant.id,
                                  sp.id,
                                  unref(variantSupplierAvailability)[variant.id]?.[sp.id] ?? true
                                )
                              }, null, 40, ["checked", "onChange"])
                            ]);
                          }), 128))
                        ]);
                      }), 128))
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/products/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_id_-Ci2EqIrg.mjs.map

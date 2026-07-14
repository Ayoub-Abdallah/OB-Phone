import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, f as useRouter, g as useSettings, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_3 } from './CopyProductLink-BBAAg2-o.mjs';
import { _ as __nuxt_component_2$1 } from './Modal-BZU919_X.mjs';
import { _ as __nuxt_component_3$1 } from './Input-Bp6KAjVT.mjs';
import { defineComponent, withAsyncContext, ref, reactive, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, createBlock, openBlock, createCommentVNode, isRef, withModifiers, withDirectives, Fragment, renderList, vModelSelect, vModelText, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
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
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const toast = useToast();
    useRouter();
    const { currencySymbol, currencyIcon } = useSettings();
    const {
      data: products,
      pending,
      refresh
    } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/products", "$XUCR-bZYF7")), __temp = await __temp, __restore(), __temp);
    const isModalOpen = ref(false);
    const editingProduct = ref(null);
    const isSubmitting = ref(false);
    const expandedProducts = ref(/* @__PURE__ */ new Set());
    function isExpanded(productId) {
      return expandedProducts.value.has(productId);
    }
    const publishing = ref(/* @__PURE__ */ new Set());
    function coverImage(item) {
      return item.media?.find((m) => m.kind === "image")?.url || null;
    }
    const hasVariants = ref(false);
    const form = reactive({
      name: "",
      sku: "",
      barcode: "",
      description: "",
      categoryId: "",
      costPrice: 0,
      marginPercent: 30,
      sellingPrice: 0,
      taxId: "",
      stockQuantity: 0,
      stockMin: 0,
      unit: "unit",
      supplierId: "",
      options: [],
      variants: []
    });
    const { data: categories } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/categories", "$TnYxppMWeh")), __temp = await __temp, __restore(), __temp);
    const { data: suppliers } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/suppliers", "$UjZLhiO4AN")), __temp = await __temp, __restore(), __temp);
    const { data: taxes } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/taxes", "$3s35DwXbeo")), __temp = await __temp, __restore(), __temp);
    watch([() => form.costPrice, () => form.marginPercent], ([cost, margin]) => {
      if (cost != null && margin != null) {
        form.sellingPrice = Number((cost * (1 + margin / 100)).toFixed(2));
      }
    });
    function openCreateModal() {
      editingProduct.value = null;
      resetForm();
      isModalOpen.value = true;
    }
    function resetForm() {
      hasVariants.value = false;
      Object.assign(form, {
        name: "",
        sku: "",
        barcode: "",
        description: "",
        categoryId: "",
        costPrice: 0,
        marginPercent: 30,
        sellingPrice: 0,
        taxId: "",
        stockQuantity: 0,
        stockMin: 0,
        unit: "unit",
        supplierId: "",
        options: [],
        variants: []
      });
    }
    function addOption() {
      form.options.push({ name: "", valuesInput: "", values: [] });
    }
    function removeOption(index) {
      form.options.splice(index, 1);
    }
    function updateOptionValues(index) {
      const opt = form.options[index];
      if (opt && opt.valuesInput) {
        opt.values = opt.valuesInput.split(",").map((v) => v.trim()).filter((v) => v);
      } else if (opt) {
        opt.values = [];
      }
    }
    function removeVariant(index) {
      form.variants.splice(index, 1);
    }
    function generateVariants() {
      if (form.options.length === 0) return;
      const groupedOptions = /* @__PURE__ */ new Map();
      form.options.forEach((opt) => {
        const name = opt.name.trim();
        if (!name) return;
        if (!groupedOptions.has(name)) {
          groupedOptions.set(name, /* @__PURE__ */ new Set());
        }
        opt.values.forEach((v) => groupedOptions.get(name).add(v));
      });
      const newOptions = [];
      groupedOptions.forEach((valuesSet, name) => {
        const values = Array.from(valuesSet);
        newOptions.push({
          name,
          values,
          valuesInput: values.join(", ")
        });
      });
      if (newOptions.length > 0) {
        form.options = newOptions;
      }
      const optionValues = form.options.map((opt) => opt.values);
      if (optionValues.some((vals) => vals.length === 0)) {
        toast.error("Incomplete Options", "Please add values for all options.");
        return;
      }
      const cartesian = (...a) => a.reduce((a2, b) => a2.flatMap((d) => b.map((e) => [d, e].flat())));
      let combinations = [];
      if (optionValues.length === 1 && optionValues[0]) {
        combinations = optionValues[0].map((v) => [v]);
      } else {
        combinations = cartesian(...optionValues);
      }
      form.variants = combinations.map((combo) => {
        const name = combo.join(" / ");
        const existing = form.variants.find((v) => v.name === name);
        if (existing) return existing;
        return {
          name,
          sku: `${form.sku}-${combo.join("-").toUpperCase()}`,
          price: form.sellingPrice,
          costPrice: form.costPrice,
          stockQuantity: 0,
          stockMin: 0
        };
      });
    }
    async function saveProduct() {
      if (!form.name.trim()) {
        toast.error("Validation error", "Product name is required");
        return;
      }
      isSubmitting.value = true;
      try {
        const payload = { ...form };
        if (hasVariants.value) {
          payload.options = form.options.map((o) => ({
            name: o.name,
            values: o.values
          }));
          payload.variants = form.variants;
        } else {
          payload.options = null;
          payload.variants = [];
        }
        const method = editingProduct.value ? "PUT" : "POST";
        const url = editingProduct.value ? `/api/products/${editingProduct.value.id}` : "/api/products";
        await $fetch(url, { method, body: payload });
        toast.success(
          editingProduct.value ? "Product updated" : "Product created",
          `"${form.name}" has been saved.`
        );
        isModalOpen.value = false;
        refresh();
      } catch (error) {
        console.error(error);
        toast.error("Error", "Failed to save product.");
      } finally {
        isSubmitting.value = false;
      }
    }
    function getStockStatus(product) {
      const stock = getTotalStock(product);
      const stockMin = getMinStock(product);
      if (stock <= 0) {
        return {
          class: "text-red-600 bg-red-50 border-red-100",
          label: "Out of stock"
        };
      }
      if (stockMin && stock <= stockMin) {
        return {
          class: "text-amber-600 bg-amber-50 border-amber-100",
          label: "Low stock"
        };
      }
      return {
        class: "text-green-600 bg-green-50 border-green-100",
        label: "In stock"
      };
    }
    function getTotalStock(product) {
      if (product.variants && product.variants.length > 0) {
        return product.variants.reduce((acc, v) => acc + (v.stockQuantity || 0), 0);
      }
      return product.stockQuantity || 0;
    }
    function getMinStock(product) {
      if (product.variants && product.variants.length > 0) {
        return product.variants.reduce((acc, v) => acc + (v.stockMin || 0), 0);
      }
      return product.stockMin || 0;
    }
    function hasProductVariants(product) {
      return product.variants && product.variants.length > 0;
    }
    function getVariantStockStatus(variant) {
      const stock = variant.stockQuantity || 0;
      if (stock <= 0) {
        return {
          class: "text-red-600 bg-red-50 border-red-100",
          label: "Out of stock"
        };
      }
      if (variant.stockMin && stock <= variant.stockMin) {
        return {
          class: "text-amber-600 bg-amber-50 border-amber-100",
          label: "Low stock"
        };
      }
      return {
        class: "text-green-600 bg-green-50 border-green-100",
        label: "In stock"
      };
    }
    const isVariantModalOpen = ref(false);
    const editingVariant = ref(null);
    const editingVariantParent = ref(null);
    const isVariantSubmitting = ref(false);
    const variantForm = reactive({
      id: "",
      name: "",
      sku: "",
      barcode: "",
      costPrice: 0,
      marginPercent: 30,
      price: 0,
      taxId: "",
      stockQuantity: 0,
      stockMin: 0,
      supplierId: ""
    });
    watch(
      [() => variantForm.costPrice, () => variantForm.marginPercent],
      ([cost, margin]) => {
        if (cost != null && margin != null) {
          variantForm.price = Number((cost * (1 + margin / 100)).toFixed(2));
        }
      }
    );
    async function saveVariant() {
      if (!editingVariant.value || !editingVariantParent.value) return;
      isVariantSubmitting.value = true;
      try {
        await $fetch(
          `/api/products/${editingVariantParent.value.id}/variants/${variantForm.id}`,
          {
            method: "PUT",
            body: variantForm
          }
        );
        toast.success("Variant updated", `"${variantForm.name}" has been saved.`);
        isVariantModalOpen.value = false;
        refresh();
      } catch (error) {
        console.error(error);
        toast.error("Error", "Failed to save variant.");
      } finally {
        isVariantSubmitting.value = false;
      }
    }
    function getSupplierName(supplierId) {
      if (!supplierId || !suppliers.value) return null;
      const supplier = suppliers.value.find((s) => s.id === supplierId);
      return supplier?.name || null;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_UiButton = __nuxt_component_2;
      const _component_Icon = __nuxt_component_0$1;
      const _component_AdminCopyProductLink = __nuxt_component_3;
      const _component_UiModal = __nuxt_component_2$1;
      const _component_UiInput = __nuxt_component_3$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-end justify-between border-b border-gray-200 pb-4"><div><h1 class="text-2xl font-semibold tracking-tight text-gray-900">${ssrInterpolate(unref(t)("products.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("products.description"))}</p></div><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/products/import" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, { variant: "outline" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:file-spreadsheet",
                    class: "mr-2 h-4 w-4"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(unref(t)("products.import.button"))}`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:file-spreadsheet",
                      class: "mr-2 h-4 w-4"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("products.import.button")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, { variant: "outline" }, {
                default: withCtx(() => [
                  createVNode(_component_Icon, {
                    name: "lucide:file-spreadsheet",
                    class: "mr-2 h-4 w-4"
                  }),
                  createTextVNode(" " + toDisplayString(unref(t)("products.import.button")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiButton, { onClick: openCreateModal }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:plus",
              class: "mr-2 h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("products.add_product"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:plus",
                class: "mr-2 h-4 w-4"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("products.add_product")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm ring-1 ring-gray-900/5"><div class="overflow-x-auto"><table class="w-full text-left text-sm whitespace-nowrap"><thead class="bg-gray-50 border-b border-gray-200"><tr><th class="h-9 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500 w-8"></th><th class="h-9 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("products.product_name"))}</th><th class="h-9 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("products.sku"))}</th><th class="h-9 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("products.category"))}</th><th class="h-9 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500 text-right">${ssrInterpolate(unref(t)("products.stock"))}</th><th class="h-9 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500 text-right">${ssrInterpolate(unref(t)("products.cost_price"))}</th><th class="h-9 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500 text-right">${ssrInterpolate(unref(t)("products.selling_price"))}</th><th class="h-9 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500 w-20"></th></tr></thead><tbody class="divide-y divide-gray-100 bg-white">`);
      if (unref(pending)) {
        _push(`<tr><td colspan="8" class="h-32 text-center"><div class="flex flex-col items-center justify-center gap-3">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-5 w-5 animate-spin text-gray-900"
        }, null, _parent));
        _push(`<span class="text-xs font-medium text-gray-500 animate-pulse">${ssrInterpolate(unref(t)("app.loading"))}</span></div></td></tr>`);
      } else if (!unref(products)?.length) {
        _push(`<tr><td colspan="8" class="p-0"><div class="flex flex-col items-center justify-center py-12 text-center bg-gray-50/30"><div class="rounded-full bg-gray-100 p-3 mb-3">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:package-open",
          class: "h-5 w-5 text-gray-400"
        }, null, _parent));
        _push(`</div><h3 class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("products.no_products"))}</h3><p class="mt-1 text-xs text-gray-500">${ssrInterpolate(unref(t)("products.no_products_description"))}</p></div></td></tr>`);
      } else {
        _push(`<!--[-->`);
        ssrRenderList(unref(products), (item, index) => {
          _push(`<!--[--><tr class="${ssrRenderClass([{ "bg-gray-50/50": isExpanded(item.id) }, "group transition-colors duration-150 ease-in-out hover:bg-gray-50"])}"><td class="h-10 px-4 py-2">`);
          if (hasProductVariants(item)) {
            _push(`<button type="button" class="p-1 rounded hover:bg-gray-200 transition-colors">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-right",
              class: ["h-4 w-4 text-gray-500 transition-transform duration-200", { "rotate-90": isExpanded(item.id) }]
            }, null, _parent));
            _push(`</button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td><td class="h-10 px-4 py-2">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/admin/products/${item.id}`,
            class: "flex items-center gap-3 text-left w-full group-hover:text-primary-600 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-gray-50"${_scopeId}>`);
                if (coverImage(item)) {
                  _push2(`<img${ssrRenderAttr("src", coverImage(item))}${ssrRenderAttr("alt", item.name)} class="h-full w-full object-cover" loading="lazy"${_scopeId}>`);
                } else {
                  _push2(ssrRenderComponent(_component_Icon, {
                    name: "lucide:box",
                    class: "h-4.5 w-4.5 text-gray-400"
                  }, null, _parent2, _scopeId));
                }
                _push2(`</div><div class="min-w-0"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><p class="truncate text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(item.name)}</p>`);
                if (hasProductVariants(item)) {
                  _push2(`<span class="inline-flex items-center rounded-full bg-primary-50 px-1.5 py-0.5 text-[10px] font-medium text-primary-700 border border-primary-100"${_scopeId}>${ssrInterpolate(item.variants?.length)} variants </span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
                if (item.barcode) {
                  _push2(`<p class="truncate text-xs text-gray-500 font-mono tracking-tight"${_scopeId}>${ssrInterpolate(item.barcode)}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                return [
                  createVNode("div", { class: "flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-gray-50" }, [
                    coverImage(item) ? (openBlock(), createBlock("img", {
                      key: 0,
                      src: coverImage(item),
                      alt: item.name,
                      class: "h-full w-full object-cover",
                      loading: "lazy"
                    }, null, 8, ["src", "alt"])) : (openBlock(), createBlock(_component_Icon, {
                      key: 1,
                      name: "lucide:box",
                      class: "h-4.5 w-4.5 text-gray-400"
                    }))
                  ]),
                  createVNode("div", { class: "min-w-0" }, [
                    createVNode("div", { class: "flex items-center gap-2" }, [
                      createVNode("p", { class: "truncate text-sm font-medium text-gray-900" }, toDisplayString(item.name), 1),
                      hasProductVariants(item) ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "inline-flex items-center rounded-full bg-primary-50 px-1.5 py-0.5 text-[10px] font-medium text-primary-700 border border-primary-100"
                      }, toDisplayString(item.variants?.length) + " variants ", 1)) : createCommentVNode("", true)
                    ]),
                    item.barcode ? (openBlock(), createBlock("p", {
                      key: 0,
                      class: "truncate text-xs text-gray-500 font-mono tracking-tight"
                    }, toDisplayString(item.barcode), 1)) : createCommentVNode("", true)
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</td><td class="h-10 px-4 py-2"><span class="font-mono text-xs text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">${ssrInterpolate(item.sku || "—")}</span></td><td class="h-10 px-4 py-2">`);
          if (item.category) {
            _push(`<div class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-2 py-0.5 text-xs font-medium text-gray-700"><span class="h-1.5 w-1.5 rounded-full" style="${ssrRenderStyle({
              backgroundColor: item.category.color || "#9CA3AF"
            })}"></span> ${ssrInterpolate(item.category.name)}</div>`);
          } else {
            _push(`<span class="text-gray-400 text-xs">—</span>`);
          }
          _push(`</td><td class="h-10 px-4 py-2 text-right"><div class="flex flex-col items-end"><span class="font-mono text-sm font-medium text-gray-900">${ssrInterpolate(getTotalStock(item))} <span class="text-gray-400 text-xs">${ssrInterpolate(item.unit)}</span></span><span class="${ssrRenderClass([
            "text-[10px] px-1.5 py-0.5 rounded border mt-0.5",
            getStockStatus(item).class
          ])}">${ssrInterpolate(getStockStatus(item).label)}</span></div></td><td class="h-10 px-4 py-2 text-right"><span class="font-mono text-xs text-gray-500">${ssrInterpolate(item.costPrice?.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</span></td><td class="h-10 px-4 py-2 text-right"><span class="font-mono text-sm font-semibold text-gray-900">${ssrInterpolate(item.sellingPrice?.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</span></td><td class="h-10 px-4 py-2"><div class="flex items-center justify-end gap-1"><button class="${ssrRenderClass([
            item.published ? "text-cobalt-600 hover:bg-cobalt-50" : "text-gray-300 hover:text-gray-500 hover:bg-gray-100",
            "p-1.5 rounded-md transition-colors"
          ])}"${ssrRenderAttr(
            "title",
            item.published ? unref(t)("products.publish.toggleOff") : unref(t)("products.publish.toggleOn")
          )}${ssrIncludeBooleanAttr(unref(publishing).has(item.id)) ? " disabled" : ""}>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: item.published ? "lucide:globe" : "lucide:globe-lock",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</button>`);
          _push(ssrRenderComponent(_component_AdminCopyProductLink, {
            slug: item.slug,
            published: item.published
          }, null, _parent));
          _push(`<button class="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:pencil",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</button><button class="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:trash-2",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</button></div></td></tr>`);
          if (hasProductVariants(item) && isExpanded(item.id)) {
            _push(`<tr><td colspan="8" class="p-0"><div class="bg-gray-50/80 border-t border-gray-100"><table class="w-full"><tbody class="divide-y divide-gray-100"><!--[-->`);
            ssrRenderList(item.variants, (variant) => {
              _push(`<tr class="hover:bg-white/80 transition-colors cursor-pointer"><td class="h-9 px-4 py-2 w-8"></td><td class="h-9 px-4 py-2"><div class="flex items-center gap-3 pl-6"><div class="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-gray-200 bg-white">`);
              _push(ssrRenderComponent(_component_Icon, {
                name: "lucide:git-branch",
                class: "h-3.5 w-3.5 text-gray-400"
              }, null, _parent));
              _push(`</div><div class="min-w-0"><span class="text-sm text-gray-700">${ssrInterpolate(variant.name)}</span>`);
              if (getSupplierName(variant.supplierId)) {
                _push(`<div class="text-[10px] text-gray-400 truncate">`);
                _push(ssrRenderComponent(_component_Icon, {
                  name: "lucide:truck",
                  class: "h-2.5 w-2.5 inline mr-0.5"
                }, null, _parent));
                _push(` ${ssrInterpolate(getSupplierName(variant.supplierId))}</div>`);
              } else {
                _push(`<!---->`);
              }
              _push(`</div></div></td><td class="h-9 px-4 py-2"><span class="font-mono text-xs text-gray-500 bg-white px-1.5 py-0.5 rounded border border-gray-100">${ssrInterpolate(variant.sku || "—")}</span></td><td class="h-9 px-4 py-2">`);
              if (variant.barcode) {
                _push(`<span class="font-mono text-xs text-gray-400">${ssrInterpolate(variant.barcode)}</span>`);
              } else {
                _push(`<!---->`);
              }
              _push(`</td><td class="h-9 px-4 py-2 text-right"><div class="flex flex-col items-end"><span class="font-mono text-sm text-gray-700">${ssrInterpolate(variant.stockQuantity || 0)} <span class="text-gray-400 text-xs">${ssrInterpolate(item.unit)}</span></span><span class="${ssrRenderClass([
                "text-[10px] px-1.5 py-0.5 rounded border mt-0.5",
                getVariantStockStatus(variant).class
              ])}">${ssrInterpolate(getVariantStockStatus(variant).label)}</span></div></td><td class="h-9 px-4 py-2 text-right"><span class="font-mono text-xs text-gray-500">${ssrInterpolate(variant.costPrice?.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</span></td><td class="h-9 px-4 py-2 text-right"><span class="font-mono text-sm text-gray-700">${ssrInterpolate(variant.price?.toFixed(2))} ${ssrInterpolate(unref(currencySymbol))}</span></td><td class="h-9 px-4 py-2 w-20"><div class="flex justify-end"><button class="p-1 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors">`);
              _push(ssrRenderComponent(_component_Icon, {
                name: "lucide:pencil",
                class: "h-3.5 w-3.5"
              }, null, _parent));
              _push(`</button></div></td></tr>`);
            });
            _push(`<!--]--></tbody></table></div></td></tr>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]-->`);
      }
      _push(`</tbody></table></div></div>`);
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isVariantModalOpen),
        "onUpdate:open": ($event) => isRef(isVariantModalOpen) ? isVariantModalOpen.value = $event : null,
        title: unref(t)("products.edit_variant"),
        description: `${unref(t)("products.variant_config_description")} ${unref(variantForm).name}`,
        size: "lg"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "secondary",
              onClick: ($event) => isVariantModalOpen.value = false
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
            _push2(ssrRenderComponent(_component_UiButton, {
              type: "submit",
              form: "variant-form",
              loading: unref(isVariantSubmitting)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (!unref(isVariantSubmitting)) {
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: "lucide:save",
                      class: "mr-2 h-4 w-4"
                    }, null, _parent3, _scopeId2));
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(` ${ssrInterpolate(unref(t)("products.save_variant"))}`);
                } else {
                  return [
                    !unref(isVariantSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                      key: 0,
                      name: "lucide:save",
                      class: "mr-2 h-4 w-4"
                    })) : createCommentVNode("", true),
                    createTextVNode(" " + toDisplayString(unref(t)("products.save_variant")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                variant: "secondary",
                onClick: ($event) => isVariantModalOpen.value = false
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                ]),
                _: 1
              }, 8, ["onClick"]),
              createVNode(_component_UiButton, {
                type: "submit",
                form: "variant-form",
                loading: unref(isVariantSubmitting)
              }, {
                default: withCtx(() => [
                  !unref(isVariantSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                    key: 0,
                    name: "lucide:save",
                    class: "mr-2 h-4 w-4"
                  })) : createCommentVNode("", true),
                  createTextVNode(" " + toDisplayString(unref(t)("products.save_variant")), 1)
                ]),
                _: 1
              }, 8, ["loading"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form id="variant-form" class="space-y-6"${_scopeId}><div${_scopeId}><h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2"${_scopeId}>${ssrInterpolate(unref(t)("products.identification"))}</h3><div class="grid grid-cols-12 gap-4"${_scopeId}><div class="col-span-12"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(variantForm).name,
              "onUpdate:modelValue": ($event) => unref(variantForm).name = $event,
              label: unref(t)("products.variant") + " " + unref(t)("app.name"),
              placeholder: "Ex: Red / XL",
              disabled: ""
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="col-span-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(variantForm).sku,
              "onUpdate:modelValue": ($event) => unref(variantForm).sku = $event,
              label: unref(t)("products.sku_ref"),
              placeholder: "PRO-001-RED"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="col-span-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(variantForm).barcode,
              "onUpdate:modelValue": ($event) => unref(variantForm).barcode = $event,
              label: unref(t)("products.barcode_ean"),
              placeholder: unref(t)("products.barcode_placeholder"),
              icon: "lucide:scan-barcode"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div><div${_scopeId}><h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2"${_scopeId}>${ssrInterpolate(unref(t)("products.financials"))}</h3><div class="grid grid-cols-12 gap-4"${_scopeId}><div class="col-span-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(variantForm).costPrice,
              "onUpdate:modelValue": ($event) => unref(variantForm).costPrice = $event,
              modelModifiers: { number: true },
              type: "number",
              label: unref(t)("products.cost_price"),
              placeholder: "0.00",
              icon: unref(currencyIcon)
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="col-span-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(variantForm).marginPercent,
              "onUpdate:modelValue": ($event) => unref(variantForm).marginPercent = $event,
              modelModifiers: { number: true },
              type: "number",
              label: unref(t)("products.margin_percent")
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="col-span-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(variantForm).price,
              "onUpdate:modelValue": ($event) => unref(variantForm).price = $event,
              modelModifiers: { number: true },
              type: "number",
              label: unref(t)("products.selling_price"),
              icon: unref(currencyIcon),
              class: "font-bold"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="col-span-6"${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1.5"${_scopeId}>${ssrInterpolate(unref(t)("products.tax_rate"))}</label><select class="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(variantForm).taxId) ? ssrLooseContain(unref(variantForm).taxId, "") : ssrLooseEqual(unref(variantForm).taxId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.no_tax"))}</option><!--[-->`);
            ssrRenderList(unref(taxes), (tax) => {
              _push2(`<option${ssrRenderAttr("value", tax.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(variantForm).taxId) ? ssrLooseContain(unref(variantForm).taxId, tax.id) : ssrLooseEqual(unref(variantForm).taxId, tax.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(tax.name)} (${ssrInterpolate(tax.rate * 100)}%) </option>`);
            });
            _push2(`<!--]--></select></div><div class="col-span-6"${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1.5"${_scopeId}>${ssrInterpolate(unref(t)("products.supplier"))}</label><select class="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(variantForm).supplierId) ? ssrLooseContain(unref(variantForm).supplierId, "") : ssrLooseEqual(unref(variantForm).supplierId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.select_supplier"))}</option><!--[-->`);
            ssrRenderList(unref(suppliers), (sup) => {
              _push2(`<option${ssrRenderAttr("value", sup.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(variantForm).supplierId) ? ssrLooseContain(unref(variantForm).supplierId, sup.id) : ssrLooseEqual(unref(variantForm).supplierId, sup.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(sup.name)}</option>`);
            });
            _push2(`<!--]--></select></div></div></div><div${_scopeId}><h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2"${_scopeId}>${ssrInterpolate(unref(t)("products.inventory_control"))}</h3><div class="grid grid-cols-12 gap-4 bg-gray-50/50 p-4 rounded-lg border border-gray-200/50"${_scopeId}><div class="col-span-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(variantForm).stockQuantity,
              "onUpdate:modelValue": ($event) => unref(variantForm).stockQuantity = $event,
              modelModifiers: { number: true },
              type: "number",
              label: unref(t)("products.current_stock"),
              placeholder: "0"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="col-span-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(variantForm).stockMin,
              "onUpdate:modelValue": ($event) => unref(variantForm).stockMin = $event,
              modelModifiers: { number: true },
              type: "number",
              label: unref(t)("products.low_stock_alert"),
              placeholder: "0"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div></form>`);
          } else {
            return [
              createVNode("form", {
                id: "variant-form",
                class: "space-y-6",
                onSubmit: withModifiers(saveVariant, ["prevent"])
              }, [
                createVNode("div", null, [
                  createVNode("h3", { class: "text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2" }, toDisplayString(unref(t)("products.identification")), 1),
                  createVNode("div", { class: "grid grid-cols-12 gap-4" }, [
                    createVNode("div", { class: "col-span-12" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(variantForm).name,
                        "onUpdate:modelValue": ($event) => unref(variantForm).name = $event,
                        label: unref(t)("products.variant") + " " + unref(t)("app.name"),
                        placeholder: "Ex: Red / XL",
                        disabled: ""
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                    ]),
                    createVNode("div", { class: "col-span-6" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(variantForm).sku,
                        "onUpdate:modelValue": ($event) => unref(variantForm).sku = $event,
                        label: unref(t)("products.sku_ref"),
                        placeholder: "PRO-001-RED"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                    ]),
                    createVNode("div", { class: "col-span-6" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(variantForm).barcode,
                        "onUpdate:modelValue": ($event) => unref(variantForm).barcode = $event,
                        label: unref(t)("products.barcode_ean"),
                        placeholder: unref(t)("products.barcode_placeholder"),
                        icon: "lucide:scan-barcode"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder"])
                    ])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("h3", { class: "text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2" }, toDisplayString(unref(t)("products.financials")), 1),
                  createVNode("div", { class: "grid grid-cols-12 gap-4" }, [
                    createVNode("div", { class: "col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(variantForm).costPrice,
                        "onUpdate:modelValue": ($event) => unref(variantForm).costPrice = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.cost_price"),
                        placeholder: "0.00",
                        icon: unref(currencyIcon)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "icon"])
                    ]),
                    createVNode("div", { class: "col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(variantForm).marginPercent,
                        "onUpdate:modelValue": ($event) => unref(variantForm).marginPercent = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.margin_percent")
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                    ]),
                    createVNode("div", { class: "col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(variantForm).price,
                        "onUpdate:modelValue": ($event) => unref(variantForm).price = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.selling_price"),
                        icon: unref(currencyIcon),
                        class: "font-bold"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "icon"])
                    ]),
                    createVNode("div", { class: "col-span-6" }, [
                      createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1.5" }, toDisplayString(unref(t)("products.tax_rate")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(variantForm).taxId = $event,
                        class: "block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"
                      }, [
                        createVNode("option", { value: "" }, toDisplayString(unref(t)("products.no_tax")), 1),
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(taxes), (tax) => {
                          return openBlock(), createBlock("option", {
                            key: tax.id,
                            value: tax.id
                          }, toDisplayString(tax.name) + " (" + toDisplayString(tax.rate * 100) + "%) ", 9, ["value"]);
                        }), 128))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(variantForm).taxId]
                      ])
                    ]),
                    createVNode("div", { class: "col-span-6" }, [
                      createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1.5" }, toDisplayString(unref(t)("products.supplier")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(variantForm).supplierId = $event,
                        class: "block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"
                      }, [
                        createVNode("option", { value: "" }, toDisplayString(unref(t)("products.select_supplier")), 1),
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(suppliers), (sup) => {
                          return openBlock(), createBlock("option", {
                            key: sup.id,
                            value: sup.id
                          }, toDisplayString(sup.name), 9, ["value"]);
                        }), 128))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(variantForm).supplierId]
                      ])
                    ])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("h3", { class: "text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2" }, toDisplayString(unref(t)("products.inventory_control")), 1),
                  createVNode("div", { class: "grid grid-cols-12 gap-4 bg-gray-50/50 p-4 rounded-lg border border-gray-200/50" }, [
                    createVNode("div", { class: "col-span-6" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(variantForm).stockQuantity,
                        "onUpdate:modelValue": ($event) => unref(variantForm).stockQuantity = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.current_stock"),
                        placeholder: "0"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                    ]),
                    createVNode("div", { class: "col-span-6" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(variantForm).stockMin,
                        "onUpdate:modelValue": ($event) => unref(variantForm).stockMin = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.low_stock_alert"),
                        placeholder: "0"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                    ])
                  ])
                ])
              ], 32)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isModalOpen),
        "onUpdate:open": ($event) => isRef(isModalOpen) ? isModalOpen.value = $event : null,
        title: unref(editingProduct) ? unref(t)("products.edit_product") : unref(t)("products.new_product"),
        description: unref(t)("products.fill_details"),
        size: "lg"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "secondary",
              onClick: ($event) => isModalOpen.value = false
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
            _push2(ssrRenderComponent(_component_UiButton, {
              type: "submit",
              form: "product-form",
              loading: unref(isSubmitting)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (!unref(isSubmitting)) {
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: "lucide:save",
                      class: "mr-2 h-4 w-4"
                    }, null, _parent3, _scopeId2));
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(` ${ssrInterpolate(unref(editingProduct) ? unref(t)("app.save") : unref(t)("products.add_product"))}`);
                } else {
                  return [
                    !unref(isSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                      key: 0,
                      name: "lucide:save",
                      class: "mr-2 h-4 w-4"
                    })) : createCommentVNode("", true),
                    createTextVNode(" " + toDisplayString(unref(editingProduct) ? unref(t)("app.save") : unref(t)("products.add_product")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                variant: "secondary",
                onClick: ($event) => isModalOpen.value = false
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                ]),
                _: 1
              }, 8, ["onClick"]),
              createVNode(_component_UiButton, {
                type: "submit",
                form: "product-form",
                loading: unref(isSubmitting)
              }, {
                default: withCtx(() => [
                  !unref(isSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                    key: 0,
                    name: "lucide:save",
                    class: "mr-2 h-4 w-4"
                  })) : createCommentVNode("", true),
                  createTextVNode(" " + toDisplayString(unref(editingProduct) ? unref(t)("app.save") : unref(t)("products.add_product")), 1)
                ]),
                _: 1
              }, 8, ["loading"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form id="product-form" class="space-y-6"${_scopeId}><div${_scopeId}><h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2"${_scopeId}> Identification </h3><div class="grid grid-cols-12 gap-4"${_scopeId}><div class="col-span-12"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              label: unref(t)("products.product_name"),
              placeholder: unref(t)("products.product_name_placeholder"),
              required: ""
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="col-span-6 sm:col-span-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).sku,
              "onUpdate:modelValue": ($event) => unref(form).sku = $event,
              label: unref(t)("products.sku_ref"),
              placeholder: unref(t)("products.sku_placeholder")
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="col-span-6 sm:col-span-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(form).barcode,
              "onUpdate:modelValue": ($event) => unref(form).barcode = $event,
              label: unref(t)("products.barcode_ean"),
              placeholder: unref(t)("products.barcode_placeholder"),
              icon: "lucide:scan-barcode"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="col-span-12 sm:col-span-4"${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1.5"${_scopeId}>${ssrInterpolate(unref(t)("products.category"))}</label><div class="relative"${_scopeId}><select class="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).categoryId) ? ssrLooseContain(unref(form).categoryId, "") : ssrLooseEqual(unref(form).categoryId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.uncategorized"))}</option><!--[-->`);
            ssrRenderList(unref(categories), (cat) => {
              _push2(`<option${ssrRenderAttr("value", cat.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).categoryId) ? ssrLooseContain(unref(form).categoryId, cat.id) : ssrLooseEqual(unref(form).categoryId, cat.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(cat.name)}</option>`);
            });
            _push2(`<!--]--></select></div></div></div></div><div${_scopeId}><div class="flex items-center justify-between mb-3 border-b border-gray-100 pb-2"${_scopeId}><h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider"${_scopeId}>${ssrInterpolate(unref(t)("products.product_variants"))}</h3><div class="flex items-center gap-2"${_scopeId}><span class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(unref(t)("products.has_variants"))}</span><button type="button" class="${ssrRenderClass([unref(hasVariants) ? "bg-gray-900" : "bg-gray-200", "relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"])}"${_scopeId}><span class="${ssrRenderClass([unref(hasVariants) ? "translate-x-4" : "translate-x-0", "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"])}"${_scopeId}></span></button></div></div>`);
            if (unref(hasVariants)) {
              _push2(`<div class="space-y-6"${_scopeId}><div class="bg-gray-50 p-4 rounded-lg border border-gray-200"${_scopeId}><div class="flex justify-between items-center mb-3"${_scopeId}><h4 class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(unref(t)("products.options"))}</h4><button type="button" class="text-xs text-primary-600 hover:text-primary-700 font-medium"${_scopeId}> + ${ssrInterpolate(unref(t)("products.add_option"))}</button></div><div class="space-y-3"${_scopeId}><!--[-->`);
              ssrRenderList(unref(form).options, (option, idx) => {
                _push2(`<div class="flex gap-3 items-start"${_scopeId}><div class="w-1/3"${_scopeId}><input${ssrRenderAttr("value", option.name)} type="text"${ssrRenderAttr("placeholder", unref(t)("products.option_name_placeholder"))} class="block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900 sm:text-sm h-8"${_scopeId}></div><div class="flex-1"${_scopeId}><input${ssrRenderAttr("value", option.valuesInput)} type="text"${ssrRenderAttr("placeholder", unref(t)("products.option_values_placeholder"))} class="block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900 sm:text-sm h-8"${_scopeId}></div><button type="button" class="text-gray-400 hover:text-red-500 p-1"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:x",
                  class: "h-4 w-4"
                }, null, _parent2, _scopeId));
                _push2(`</button></div>`);
              });
              _push2(`<!--]-->`);
              if (unref(form).options.length === 0) {
                _push2(`<div class="text-center py-2 text-sm text-gray-500 italic"${_scopeId}>${ssrInterpolate(unref(t)("products.no_options"))}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="mt-4 pt-3 border-t border-gray-200 flex justify-end"${_scopeId}><button type="button" class="text-sm bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 shadow-sm"${_scopeId}>${ssrInterpolate(unref(t)("products.generate_variants"))}</button></div></div>`);
              if (unref(form).variants.length > 0) {
                _push2(`<div class="border border-gray-200 rounded-lg overflow-hidden"${_scopeId}><table class="min-w-full divide-y divide-gray-200"${_scopeId}><thead class="bg-gray-50"${_scopeId}><tr${_scopeId}><th scope="col" class="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}>${ssrInterpolate(unref(t)("products.variant"))}</th><th scope="col" class="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24"${_scopeId}>${ssrInterpolate(unref(t)("products.price"))}</th><th scope="col" class="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24"${_scopeId}>${ssrInterpolate(unref(t)("products.stock"))}</th><th scope="col" class="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24"${_scopeId}>${ssrInterpolate(unref(t)("products.sku"))}</th><th scope="col" class="relative px-3 py-2"${_scopeId}><span class="sr-only"${_scopeId}>${ssrInterpolate(unref(t)("app.delete"))}</span></th></tr></thead><tbody class="bg-white divide-y divide-gray-200"${_scopeId}><!--[-->`);
                ssrRenderList(unref(form).variants, (variant, idx) => {
                  _push2(`<tr${_scopeId}><td class="px-3 py-2 text-sm font-medium text-gray-900"${_scopeId}><input${ssrRenderAttr("value", variant.name)} type="text" class="block w-full border-0 p-0 text-gray-900 placeholder-gray-500 focus:ring-0 sm:text-sm"${_scopeId}></td><td class="px-3 py-2 text-sm text-gray-500"${_scopeId}><input${ssrRenderAttr("value", variant.price)} type="number" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500 sm:text-xs py-1"${_scopeId}></td><td class="px-3 py-2 text-sm text-gray-500"${_scopeId}><input${ssrRenderAttr("value", variant.stockQuantity)} type="number" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500 sm:text-xs py-1"${_scopeId}></td><td class="px-3 py-2 text-sm text-gray-500"${_scopeId}><input${ssrRenderAttr("value", variant.sku)} type="text" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500 sm:text-xs py-1"${_scopeId}></td><td class="px-3 py-2 text-right text-sm font-medium"${_scopeId}><button type="button" class="text-gray-400 hover:text-red-600"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_Icon, {
                    name: "lucide:trash-2",
                    class: "h-4 w-4"
                  }, null, _parent2, _scopeId));
                  _push2(`</button></td></tr>`);
                });
                _push2(`<!--]--></tbody></table></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (!unref(hasVariants)) {
              _push2(`<div${_scopeId}><h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2"${_scopeId}>${ssrInterpolate(unref(t)("products.financials"))}</h3><div class="grid grid-cols-12 gap-4"${_scopeId}><div class="col-span-4"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UiInput, {
                modelValue: unref(form).costPrice,
                "onUpdate:modelValue": ($event) => unref(form).costPrice = $event,
                modelModifiers: { number: true },
                type: "number",
                label: unref(t)("products.cost_price"),
                placeholder: "0.00",
                icon: unref(currencyIcon)
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="col-span-4"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UiInput, {
                modelValue: unref(form).marginPercent,
                "onUpdate:modelValue": ($event) => unref(form).marginPercent = $event,
                modelModifiers: { number: true },
                type: "number",
                label: unref(t)("products.margin_percent")
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="col-span-4"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UiInput, {
                modelValue: unref(form).sellingPrice,
                "onUpdate:modelValue": ($event) => unref(form).sellingPrice = $event,
                modelModifiers: { number: true },
                type: "number",
                label: unref(t)("products.selling_price"),
                icon: unref(currencyIcon),
                class: "font-bold"
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="col-span-6"${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1.5"${_scopeId}>${ssrInterpolate(unref(t)("products.tax_rate"))}</label><select class="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).taxId) ? ssrLooseContain(unref(form).taxId, "") : ssrLooseEqual(unref(form).taxId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.no_tax"))}</option><!--[-->`);
              ssrRenderList(unref(taxes), (tax) => {
                _push2(`<option${ssrRenderAttr("value", tax.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).taxId) ? ssrLooseContain(unref(form).taxId, tax.id) : ssrLooseEqual(unref(form).taxId, tax.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(tax.name)} (${ssrInterpolate(tax.rate * 100)}%) </option>`);
              });
              _push2(`<!--]--></select></div><div class="col-span-6"${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1.5"${_scopeId}>${ssrInterpolate(unref(t)("products.supplier"))}</label><select class="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).supplierId) ? ssrLooseContain(unref(form).supplierId, "") : ssrLooseEqual(unref(form).supplierId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.select_supplier"))}</option><!--[-->`);
              ssrRenderList(unref(suppliers), (sup) => {
                _push2(`<option${ssrRenderAttr("value", sup.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).supplierId) ? ssrLooseContain(unref(form).supplierId, sup.id) : ssrLooseEqual(unref(form).supplierId, sup.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(sup.name)}</option>`);
              });
              _push2(`<!--]--></select></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (!unref(hasVariants)) {
              _push2(`<div${_scopeId}><h3 class="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2"${_scopeId}>${ssrInterpolate(unref(t)("products.inventory_control"))}</h3><div class="grid grid-cols-12 gap-4 bg-gray-50/50 p-4 rounded-lg border border-gray-200/50"${_scopeId}><div class="col-span-4"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UiInput, {
                modelValue: unref(form).stockQuantity,
                "onUpdate:modelValue": ($event) => unref(form).stockQuantity = $event,
                modelModifiers: { number: true },
                type: "number",
                label: unref(t)("products.current_stock"),
                placeholder: "0"
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="col-span-4"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UiInput, {
                modelValue: unref(form).stockMin,
                "onUpdate:modelValue": ($event) => unref(form).stockMin = $event,
                modelModifiers: { number: true },
                type: "number",
                label: unref(t)("products.low_stock_alert"),
                placeholder: "0"
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="col-span-4"${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1.5"${_scopeId}>${ssrInterpolate(unref(t)("products.unit_type"))}</label><select class="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"${_scopeId}><option value="unit"${ssrIncludeBooleanAttr(Array.isArray(unref(form).unit) ? ssrLooseContain(unref(form).unit, "unit") : ssrLooseEqual(unref(form).unit, "unit")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.pieces_unit"))}</option><option value="kg"${ssrIncludeBooleanAttr(Array.isArray(unref(form).unit) ? ssrLooseContain(unref(form).unit, "kg") : ssrLooseEqual(unref(form).unit, "kg")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.weight_unit"))}</option><option value="m"${ssrIncludeBooleanAttr(Array.isArray(unref(form).unit) ? ssrLooseContain(unref(form).unit, "m") : ssrLooseEqual(unref(form).unit, "m")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.length_unit"))}</option><option value="l"${ssrIncludeBooleanAttr(Array.isArray(unref(form).unit) ? ssrLooseContain(unref(form).unit, "l") : ssrLooseEqual(unref(form).unit, "l")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.volume_unit"))}</option></select></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</form>`);
          } else {
            return [
              createVNode("form", {
                id: "product-form",
                class: "space-y-6",
                onSubmit: withModifiers(saveProduct, ["prevent"])
              }, [
                createVNode("div", null, [
                  createVNode("h3", { class: "text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2" }, " Identification "),
                  createVNode("div", { class: "grid grid-cols-12 gap-4" }, [
                    createVNode("div", { class: "col-span-12" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).name,
                        "onUpdate:modelValue": ($event) => unref(form).name = $event,
                        label: unref(t)("products.product_name"),
                        placeholder: unref(t)("products.product_name_placeholder"),
                        required: ""
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder"])
                    ]),
                    createVNode("div", { class: "col-span-6 sm:col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).sku,
                        "onUpdate:modelValue": ($event) => unref(form).sku = $event,
                        label: unref(t)("products.sku_ref"),
                        placeholder: unref(t)("products.sku_placeholder")
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder"])
                    ]),
                    createVNode("div", { class: "col-span-6 sm:col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).barcode,
                        "onUpdate:modelValue": ($event) => unref(form).barcode = $event,
                        label: unref(t)("products.barcode_ean"),
                        placeholder: unref(t)("products.barcode_placeholder"),
                        icon: "lucide:scan-barcode"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder"])
                    ]),
                    createVNode("div", { class: "col-span-12 sm:col-span-4" }, [
                      createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1.5" }, toDisplayString(unref(t)("products.category")), 1),
                      createVNode("div", { class: "relative" }, [
                        withDirectives(createVNode("select", {
                          "onUpdate:modelValue": ($event) => unref(form).categoryId = $event,
                          class: "block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"
                        }, [
                          createVNode("option", { value: "" }, toDisplayString(unref(t)("products.uncategorized")), 1),
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(categories), (cat) => {
                            return openBlock(), createBlock("option", {
                              key: cat.id,
                              value: cat.id
                            }, toDisplayString(cat.name), 9, ["value"]);
                          }), 128))
                        ], 8, ["onUpdate:modelValue"]), [
                          [vModelSelect, unref(form).categoryId]
                        ])
                      ])
                    ])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("div", { class: "flex items-center justify-between mb-3 border-b border-gray-100 pb-2" }, [
                    createVNode("h3", { class: "text-xs font-bold text-gray-900 uppercase tracking-wider" }, toDisplayString(unref(t)("products.product_variants")), 1),
                    createVNode("div", { class: "flex items-center gap-2" }, [
                      createVNode("span", { class: "text-sm text-gray-600" }, toDisplayString(unref(t)("products.has_variants")), 1),
                      createVNode("button", {
                        type: "button",
                        class: ["relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2", unref(hasVariants) ? "bg-gray-900" : "bg-gray-200"],
                        onClick: ($event) => hasVariants.value = !unref(hasVariants)
                      }, [
                        createVNode("span", {
                          class: ["pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out", unref(hasVariants) ? "translate-x-4" : "translate-x-0"]
                        }, null, 2)
                      ], 10, ["onClick"])
                    ])
                  ]),
                  unref(hasVariants) ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "space-y-6"
                  }, [
                    createVNode("div", { class: "bg-gray-50 p-4 rounded-lg border border-gray-200" }, [
                      createVNode("div", { class: "flex justify-between items-center mb-3" }, [
                        createVNode("h4", { class: "text-sm font-medium text-gray-900" }, toDisplayString(unref(t)("products.options")), 1),
                        createVNode("button", {
                          type: "button",
                          class: "text-xs text-primary-600 hover:text-primary-700 font-medium",
                          onClick: addOption
                        }, " + " + toDisplayString(unref(t)("products.add_option")), 1)
                      ]),
                      createVNode("div", { class: "space-y-3" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(form).options, (option, idx) => {
                          return openBlock(), createBlock("div", {
                            key: idx,
                            class: "flex gap-3 items-start"
                          }, [
                            createVNode("div", { class: "w-1/3" }, [
                              withDirectives(createVNode("input", {
                                "onUpdate:modelValue": ($event) => option.name = $event,
                                type: "text",
                                placeholder: unref(t)("products.option_name_placeholder"),
                                class: "block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900 sm:text-sm h-8"
                              }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                                [vModelText, option.name]
                              ])
                            ]),
                            createVNode("div", { class: "flex-1" }, [
                              withDirectives(createVNode("input", {
                                "onUpdate:modelValue": ($event) => option.valuesInput = $event,
                                type: "text",
                                placeholder: unref(t)("products.option_values_placeholder"),
                                class: "block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900 sm:text-sm h-8",
                                onBlur: ($event) => updateOptionValues(idx)
                              }, null, 40, ["onUpdate:modelValue", "placeholder", "onBlur"]), [
                                [vModelText, option.valuesInput]
                              ])
                            ]),
                            createVNode("button", {
                              type: "button",
                              class: "text-gray-400 hover:text-red-500 p-1",
                              onClick: ($event) => removeOption(idx)
                            }, [
                              createVNode(_component_Icon, {
                                name: "lucide:x",
                                class: "h-4 w-4"
                              })
                            ], 8, ["onClick"])
                          ]);
                        }), 128)),
                        unref(form).options.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-center py-2 text-sm text-gray-500 italic"
                        }, toDisplayString(unref(t)("products.no_options")), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "mt-4 pt-3 border-t border-gray-200 flex justify-end" }, [
                        createVNode("button", {
                          type: "button",
                          class: "text-sm bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 shadow-sm",
                          onClick: generateVariants
                        }, toDisplayString(unref(t)("products.generate_variants")), 1)
                      ])
                    ]),
                    unref(form).variants.length > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "border border-gray-200 rounded-lg overflow-hidden"
                    }, [
                      createVNode("table", { class: "min-w-full divide-y divide-gray-200" }, [
                        createVNode("thead", { class: "bg-gray-50" }, [
                          createVNode("tr", null, [
                            createVNode("th", {
                              scope: "col",
                              class: "px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            }, toDisplayString(unref(t)("products.variant")), 1),
                            createVNode("th", {
                              scope: "col",
                              class: "px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24"
                            }, toDisplayString(unref(t)("products.price")), 1),
                            createVNode("th", {
                              scope: "col",
                              class: "px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24"
                            }, toDisplayString(unref(t)("products.stock")), 1),
                            createVNode("th", {
                              scope: "col",
                              class: "px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24"
                            }, toDisplayString(unref(t)("products.sku")), 1),
                            createVNode("th", {
                              scope: "col",
                              class: "relative px-3 py-2"
                            }, [
                              createVNode("span", { class: "sr-only" }, toDisplayString(unref(t)("app.delete")), 1)
                            ])
                          ])
                        ]),
                        createVNode("tbody", { class: "bg-white divide-y divide-gray-200" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(form).variants, (variant, idx) => {
                            return openBlock(), createBlock("tr", { key: idx }, [
                              createVNode("td", { class: "px-3 py-2 text-sm font-medium text-gray-900" }, [
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => variant.name = $event,
                                  type: "text",
                                  class: "block w-full border-0 p-0 text-gray-900 placeholder-gray-500 focus:ring-0 sm:text-sm"
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, variant.name]
                                ])
                              ]),
                              createVNode("td", { class: "px-3 py-2 text-sm text-gray-500" }, [
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => variant.price = $event,
                                  type: "number",
                                  class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500 sm:text-xs py-1"
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [
                                    vModelText,
                                    variant.price,
                                    void 0,
                                    { number: true }
                                  ]
                                ])
                              ]),
                              createVNode("td", { class: "px-3 py-2 text-sm text-gray-500" }, [
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => variant.stockQuantity = $event,
                                  type: "number",
                                  class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500 sm:text-xs py-1"
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [
                                    vModelText,
                                    variant.stockQuantity,
                                    void 0,
                                    { number: true }
                                  ]
                                ])
                              ]),
                              createVNode("td", { class: "px-3 py-2 text-sm text-gray-500" }, [
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => variant.sku = $event,
                                  type: "text",
                                  class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500 sm:text-xs py-1"
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, variant.sku]
                                ])
                              ]),
                              createVNode("td", { class: "px-3 py-2 text-right text-sm font-medium" }, [
                                createVNode("button", {
                                  type: "button",
                                  class: "text-gray-400 hover:text-red-600",
                                  onClick: ($event) => removeVariant(idx)
                                }, [
                                  createVNode(_component_Icon, {
                                    name: "lucide:trash-2",
                                    class: "h-4 w-4"
                                  })
                                ], 8, ["onClick"])
                              ])
                            ]);
                          }), 128))
                        ])
                      ])
                    ])) : createCommentVNode("", true)
                  ])) : createCommentVNode("", true)
                ]),
                !unref(hasVariants) ? (openBlock(), createBlock("div", { key: 0 }, [
                  createVNode("h3", { class: "text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2" }, toDisplayString(unref(t)("products.financials")), 1),
                  createVNode("div", { class: "grid grid-cols-12 gap-4" }, [
                    createVNode("div", { class: "col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).costPrice,
                        "onUpdate:modelValue": ($event) => unref(form).costPrice = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.cost_price"),
                        placeholder: "0.00",
                        icon: unref(currencyIcon)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "icon"])
                    ]),
                    createVNode("div", { class: "col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).marginPercent,
                        "onUpdate:modelValue": ($event) => unref(form).marginPercent = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.margin_percent")
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                    ]),
                    createVNode("div", { class: "col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).sellingPrice,
                        "onUpdate:modelValue": ($event) => unref(form).sellingPrice = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.selling_price"),
                        icon: unref(currencyIcon),
                        class: "font-bold"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "icon"])
                    ]),
                    createVNode("div", { class: "col-span-6" }, [
                      createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1.5" }, toDisplayString(unref(t)("products.tax_rate")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(form).taxId = $event,
                        class: "block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"
                      }, [
                        createVNode("option", { value: "" }, toDisplayString(unref(t)("products.no_tax")), 1),
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(taxes), (tax) => {
                          return openBlock(), createBlock("option", {
                            key: tax.id,
                            value: tax.id
                          }, toDisplayString(tax.name) + " (" + toDisplayString(tax.rate * 100) + "%) ", 9, ["value"]);
                        }), 128))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(form).taxId]
                      ])
                    ]),
                    createVNode("div", { class: "col-span-6" }, [
                      createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1.5" }, toDisplayString(unref(t)("products.supplier")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(form).supplierId = $event,
                        class: "block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"
                      }, [
                        createVNode("option", { value: "" }, toDisplayString(unref(t)("products.select_supplier")), 1),
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(suppliers), (sup) => {
                          return openBlock(), createBlock("option", {
                            key: sup.id,
                            value: sup.id
                          }, toDisplayString(sup.name), 9, ["value"]);
                        }), 128))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(form).supplierId]
                      ])
                    ])
                  ])
                ])) : createCommentVNode("", true),
                !unref(hasVariants) ? (openBlock(), createBlock("div", { key: 1 }, [
                  createVNode("h3", { class: "text-xs font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-100 pb-2" }, toDisplayString(unref(t)("products.inventory_control")), 1),
                  createVNode("div", { class: "grid grid-cols-12 gap-4 bg-gray-50/50 p-4 rounded-lg border border-gray-200/50" }, [
                    createVNode("div", { class: "col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).stockQuantity,
                        "onUpdate:modelValue": ($event) => unref(form).stockQuantity = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.current_stock"),
                        placeholder: "0"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                    ]),
                    createVNode("div", { class: "col-span-4" }, [
                      createVNode(_component_UiInput, {
                        modelValue: unref(form).stockMin,
                        "onUpdate:modelValue": ($event) => unref(form).stockMin = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        label: unref(t)("products.low_stock_alert"),
                        placeholder: "0"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                    ]),
                    createVNode("div", { class: "col-span-4" }, [
                      createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1.5" }, toDisplayString(unref(t)("products.unit_type")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(form).unit = $event,
                        class: "block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm h-9"
                      }, [
                        createVNode("option", { value: "unit" }, toDisplayString(unref(t)("products.pieces_unit")), 1),
                        createVNode("option", { value: "kg" }, toDisplayString(unref(t)("products.weight_unit")), 1),
                        createVNode("option", { value: "m" }, toDisplayString(unref(t)("products.length_unit")), 1),
                        createVNode("option", { value: "l" }, toDisplayString(unref(t)("products.volume_unit")), 1)
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(form).unit]
                      ])
                    ])
                  ])
                ])) : createCommentVNode("", true)
              ], 32)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/products/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DiiRCyM2.mjs.map

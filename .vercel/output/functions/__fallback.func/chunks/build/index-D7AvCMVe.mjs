import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './DataTable-BMq6H2RQ.mjs';
import { _ as __nuxt_component_2$1 } from './Modal-BZU919_X.mjs';
import { defineComponent, withAsyncContext, ref, reactive, computed, watch, mergeProps, unref, withCtx, createVNode, createBlock, createCommentVNode, openBlock, toDisplayString, createTextVNode, isRef, withModifiers, withDirectives, Fragment, renderList, vModelSelect, vModelText, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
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
    const { data: movements, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/movements", "$gK-5L-VQvQ")), __temp = await __temp, __restore(), __temp);
    const isModalOpen = ref(false);
    const isSubmitting = ref(false);
    const form = reactive({
      productId: "",
      variantId: "",
      type: "in",
      quantity: 1,
      reason: "",
      reference: "",
      supplierId: ""
    });
    const { data: products } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/products", "$CRpqwLv6YY")), __temp = await __temp, __restore(), __temp);
    const { data: suppliers } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/suppliers", "$7tDsgCQP2M")), __temp = await __temp, __restore(), __temp);
    const selectedProduct = computed(() => {
      if (!form.productId || !products.value) return null;
      return products.value.find((p) => p.id === form.productId);
    });
    const productVariants = computed(() => {
      return selectedProduct.value?.variants || [];
    });
    watch(() => form.productId, () => {
      form.variantId = "";
    });
    const filters = reactive({
      search: "",
      type: "",
      productId: ""
    });
    const filteredMovements = computed(() => {
      if (!movements.value) return [];
      return movements.value.filter((movement) => {
        if (filters.type && movement.type !== filters.type) {
          return false;
        }
        if (filters.productId && movement.productId !== filters.productId) {
          return false;
        }
        if (filters.search) {
          const search = filters.search.toLowerCase();
          const matchesReference = movement.reference?.toLowerCase().includes(search);
          const matchesReason = movement.reason?.toLowerCase().includes(search);
          const matchesProduct = movement.product?.name?.toLowerCase().includes(search);
          const matchesSku = movement.product?.sku?.toLowerCase().includes(search);
          if (!matchesReference && !matchesReason && !matchesProduct && !matchesSku) {
            return false;
          }
        }
        return true;
      });
    });
    const hasActiveFilters = computed(() => {
      return filters.search || filters.type || filters.productId;
    });
    const columns = computed(() => [
      { key: "date", label: t("app.date") },
      { key: "product", label: t("movements.product") },
      { key: "type", label: t("movements.movement_type") },
      { key: "quantity", label: t("movements.quantity"), class: "text-right" },
      { key: "stock", label: t("movements.stock_after"), class: "text-right" },
      { key: "reference", label: t("movements.reference") }
    ]);
    const movementTypes = computed(() => [
      {
        value: "in",
        label: t("movements.type_in"),
        description: t("movements.type_in"),
        icon: "lucide:arrow-down",
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200"
      },
      {
        value: "out",
        label: t("movements.type_out"),
        description: t("movements.type_sale"),
        icon: "lucide:arrow-up",
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200"
      },
      {
        value: "adjustment",
        label: t("movements.type_adjustment"),
        description: t("movements.type_adjustment"),
        icon: "lucide:settings-2",
        color: "text-amber-600",
        bgColor: "bg-amber-50",
        borderColor: "border-amber-200"
      }
    ]);
    async function createMovement() {
      if (!form.productId) {
        toast.warning("Select a product");
        return;
      }
      if (productVariants.value.length > 0 && !form.variantId) {
        toast.warning("Select a variant");
        return;
      }
      isSubmitting.value = true;
      try {
        await $fetch("/api/movements", {
          method: "POST",
          body: {
            productId: form.productId,
            variantId: form.variantId || null,
            type: form.type,
            quantity: form.quantity,
            reason: form.reason,
            reference: form.reference,
            supplierId: form.supplierId
          }
        });
        toast.success("Movement recorded");
        isModalOpen.value = false;
        refresh();
      } catch (error) {
        toast.error(error?.data?.message || "Failed to record");
        console.error("Failed to create movement:", error);
      } finally {
        isSubmitting.value = false;
      }
    }
    function getMovementType(type) {
      return movementTypes.value.find((t2) => t2.value === type) || movementTypes.value[0];
    }
    function formatDate(date) {
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(date));
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiDataTable = __nuxt_component_2;
      const _component_UiModal = __nuxt_component_2$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><div class="flex items-center justify-between"><div><h1 class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(t)("movements.title"))}</h1><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("movements.description"))}</p></div><button class="btn-primary">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:plus",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("app.add"))}</button></div><div class="flex gap-2"><button class="flex items-center gap-1.5 rounded border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700 transition-colors hover:bg-green-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:arrow-down",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("stock.stock_in"))}</button><button class="flex items-center gap-1.5 rounded border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:arrow-up",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("stock.stock_out"))}</button><button class="flex items-center gap-1.5 rounded border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:settings-2",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("movements.type_adjustment"))}</button></div><div class="card p-3"><div class="flex flex-wrap items-center gap-3"><div class="relative flex-1 min-w-[200px]">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:search",
        class: "absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400"
      }, null, _parent));
      _push(`<input${ssrRenderAttr("value", unref(filters).search)} type="text"${ssrRenderAttr("placeholder", unref(t)("movements.search_placeholder"))} class="input pl-8 h-8 text-xs"></div><select class="input h-8 text-xs w-auto min-w-[120px]"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filters).type) ? ssrLooseContain(unref(filters).type, "") : ssrLooseEqual(unref(filters).type, "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("movements.all_types"))}</option><option value="in"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).type) ? ssrLooseContain(unref(filters).type, "in") : ssrLooseEqual(unref(filters).type, "in")) ? " selected" : ""}>${ssrInterpolate(unref(t)("movements.type_in"))}</option><option value="out"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).type) ? ssrLooseContain(unref(filters).type, "out") : ssrLooseEqual(unref(filters).type, "out")) ? " selected" : ""}>${ssrInterpolate(unref(t)("movements.type_out"))}</option><option value="adjustment"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).type) ? ssrLooseContain(unref(filters).type, "adjustment") : ssrLooseEqual(unref(filters).type, "adjustment")) ? " selected" : ""}>${ssrInterpolate(unref(t)("movements.type_adjustment"))}</option></select><select class="input h-8 text-xs w-auto min-w-[150px]"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filters).productId) ? ssrLooseContain(unref(filters).productId, "") : ssrLooseEqual(unref(filters).productId, "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("movements.all_products"))}</option><!--[-->`);
      ssrRenderList(unref(products), (product) => {
        _push(`<option${ssrRenderAttr("value", product.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(filters).productId) ? ssrLooseContain(unref(filters).productId, product.id) : ssrLooseEqual(unref(filters).productId, product.id)) ? " selected" : ""}>${ssrInterpolate(product.name)}</option>`);
      });
      _push(`<!--]--></select>`);
      if (unref(hasActiveFilters)) {
        _push(`<button class="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          class: "h-3.5 w-3.5"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(t)("movements.clear_filters"))}</button>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(movements)) {
        _push(`<span class="text-xs text-gray-400 ml-auto">${ssrInterpolate(unref(t)("movements.count_of_total", { count: unref(filteredMovements).length, total: unref(movements).length }))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="card overflow-hidden">`);
      _push(ssrRenderComponent(_component_UiDataTable, {
        columns: unref(columns),
        data: unref(filteredMovements),
        loading: unref(pending),
        "empty-title": unref(t)("movements.no_movements"),
        "empty-description": unref(t)("movements.no_movements_description"),
        "empty-icon": "lucide:arrow-left-right"
      }, {
        date: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="text-xs text-gray-500 font-mono"${_scopeId}>${ssrInterpolate(formatDate(item.createdAt))}</span>`);
          } else {
            return [
              createVNode("span", { class: "text-xs text-gray-500 font-mono" }, toDisplayString(formatDate(item.createdAt)), 1)
            ];
          }
        }),
        product: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-2"${_scopeId}><div class="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-gray-100"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:package",
              class: "h-3 w-3 text-gray-500"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="min-w-0"${_scopeId}><p class="truncate text-xs font-medium text-gray-900"${_scopeId}>${ssrInterpolate(item.product?.name || "Unknown")} `);
            if (item.variant) {
              _push2(`<span class="text-gray-500"${_scopeId}>- ${ssrInterpolate(item.variant.name)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</p>`);
            if (item.variant?.sku || item.product?.sku) {
              _push2(`<p class="truncate text-xs text-gray-400 font-mono"${_scopeId}>${ssrInterpolate(item.variant?.sku || item.product?.sku)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-2" }, [
                createVNode("div", { class: "flex h-6 w-6 shrink-0 items-center justify-center rounded bg-gray-100" }, [
                  createVNode(_component_Icon, {
                    name: "lucide:package",
                    class: "h-3 w-3 text-gray-500"
                  })
                ]),
                createVNode("div", { class: "min-w-0" }, [
                  createVNode("p", { class: "truncate text-xs font-medium text-gray-900" }, [
                    createTextVNode(toDisplayString(item.product?.name || "Unknown") + " ", 1),
                    item.variant ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "text-gray-500"
                    }, "- " + toDisplayString(item.variant.name), 1)) : createCommentVNode("", true)
                  ]),
                  item.variant?.sku || item.product?.sku ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "truncate text-xs text-gray-400 font-mono"
                  }, toDisplayString(item.variant?.sku || item.product?.sku), 1)) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        type: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-1.5"${_scopeId}><div class="${ssrRenderClass([getMovementType(item.type).bgColor, "flex h-5 w-5 items-center justify-center rounded"])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: getMovementType(item.type).icon,
              class: ["h-3 w-3", getMovementType(item.type).color]
            }, null, _parent2, _scopeId));
            _push2(`</div><span class="text-xs font-medium"${_scopeId}>${ssrInterpolate(getMovementType(item.type).label)}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-1.5" }, [
                createVNode("div", {
                  class: ["flex h-5 w-5 items-center justify-center rounded", getMovementType(item.type).bgColor]
                }, [
                  createVNode(_component_Icon, {
                    name: getMovementType(item.type).icon,
                    class: ["h-3 w-3", getMovementType(item.type).color]
                  }, null, 8, ["name", "class"])
                ], 2),
                createVNode("span", { class: "text-xs font-medium" }, toDisplayString(getMovementType(item.type).label), 1)
              ])
            ];
          }
        }),
        quantity: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="${ssrRenderClass([
              item.type === "in" ? "bg-green-50 text-green-700" : item.type === "out" ? "bg-red-50 text-red-700" : "bg-gray-100 text-gray-600",
              "inline-flex items-center rounded px-1.5 py-0.5 text-xs font-medium font-mono tabular-nums"
            ])}"${_scopeId}>${ssrInterpolate(item.type === "in" ? "+" : item.type === "out" ? "-" : "")}${ssrInterpolate(Math.abs(item.quantity))}</span>`);
          } else {
            return [
              createVNode("span", {
                class: [
                  "inline-flex items-center rounded px-1.5 py-0.5 text-xs font-medium font-mono tabular-nums",
                  item.type === "in" ? "bg-green-50 text-green-700" : item.type === "out" ? "bg-red-50 text-red-700" : "bg-gray-100 text-gray-600"
                ]
              }, toDisplayString(item.type === "in" ? "+" : item.type === "out" ? "-" : "") + toDisplayString(Math.abs(item.quantity)), 3)
            ];
          }
        }),
        stock: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="font-mono text-xs tabular-nums text-gray-600"${_scopeId}>${ssrInterpolate(item.stockAfter)}</span>`);
          } else {
            return [
              createVNode("span", { class: "font-mono text-xs tabular-nums text-gray-600" }, toDisplayString(item.stockAfter), 1)
            ];
          }
        }),
        reference: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="max-w-[150px]"${_scopeId}>`);
            if (item.reference) {
              _push2(`<p class="truncate text-xs font-medium text-gray-900"${_scopeId}>${ssrInterpolate(item.reference)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (item.reason) {
              _push2(`<p class="truncate text-xs text-gray-500"${_scopeId}>${ssrInterpolate(item.reason)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (!item.reference && !item.reason) {
              _push2(`<span class="text-gray-400"${_scopeId}>—</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "max-w-[150px]" }, [
                item.reference ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "truncate text-xs font-medium text-gray-900"
                }, toDisplayString(item.reference), 1)) : createCommentVNode("", true),
                item.reason ? (openBlock(), createBlock("p", {
                  key: 1,
                  class: "truncate text-xs text-gray-500"
                }, toDisplayString(item.reason), 1)) : createCommentVNode("", true),
                !item.reference && !item.reason ? (openBlock(), createBlock("span", {
                  key: 2,
                  class: "text-gray-400"
                }, "—")) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isModalOpen),
        "onUpdate:open": ($event) => isRef(isModalOpen) ? isModalOpen.value = $event : null,
        title: unref(t)("movements.new_movement")
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${_scopeId}>${ssrInterpolate(unref(t)("app.cancel"))}</button><button type="submit" form="movement-form" class="btn-primary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>`);
            if (unref(isSubmitting)) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:loader-2",
                class: "h-3.5 w-3.5 animate-spin"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(` ${ssrInterpolate(unref(t)("movements.record"))}</button>`);
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn-secondary",
                onClick: ($event) => isModalOpen.value = false
              }, toDisplayString(unref(t)("app.cancel")), 9, ["onClick"]),
              createVNode("button", {
                type: "submit",
                form: "movement-form",
                class: "btn-primary",
                disabled: unref(isSubmitting)
              }, [
                unref(isSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                  key: 0,
                  name: "lucide:loader-2",
                  class: "h-3.5 w-3.5 animate-spin"
                })) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(unref(t)("movements.record")), 1)
              ], 8, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form id="movement-form" class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("movements.product"))} <span class="text-red-500"${_scopeId}>*</span></label><select class="input" required${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).productId) ? ssrLooseContain(unref(form).productId, "") : ssrLooseEqual(unref(form).productId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("movements.select_product_placeholder"))}</option><!--[-->`);
            ssrRenderList(unref(products), (product) => {
              _push2(`<option${ssrRenderAttr("value", product.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).productId) ? ssrLooseContain(unref(form).productId, product.id) : ssrLooseEqual(unref(form).productId, product.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(product.name)} (${ssrInterpolate(product.stockQuantity)} ${ssrInterpolate(unref(t)("movements.in_stock"))}) </option>`);
            });
            _push2(`<!--]--></select></div>`);
            if (unref(productVariants).length > 0) {
              _push2(`<div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("products.variant"))} <span class="text-red-500"${_scopeId}>*</span></label><select class="input" required${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).variantId) ? ssrLooseContain(unref(form).variantId, "") : ssrLooseEqual(unref(form).variantId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("products.select_variant"))}</option><!--[-->`);
              ssrRenderList(unref(productVariants), (variant) => {
                _push2(`<option${ssrRenderAttr("value", variant.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).variantId) ? ssrLooseContain(unref(form).variantId, variant.id) : ssrLooseEqual(unref(form).variantId, variant.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(variant.name)} (${ssrInterpolate(variant.stockQuantity)} ${ssrInterpolate(unref(t)("movements.in_stock"))}) </option>`);
              });
              _push2(`<!--]--></select></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("movements.type"))} <span class="text-red-500"${_scopeId}>*</span></label><div class="grid grid-cols-3 gap-2"${_scopeId}><!--[-->`);
            ssrRenderList(unref(movementTypes), (type) => {
              _push2(`<button type="button" class="${ssrRenderClass([
                unref(form).type === type.value ? `${type.bgColor} ${type.borderColor}` : "border-gray-200 hover:border-gray-300 hover:bg-gray-50",
                "flex flex-col items-center gap-1.5 rounded border p-3 transition-all"
              ])}"${_scopeId}><div class="${ssrRenderClass([unref(form).type === type.value ? type.bgColor : "bg-gray-100", "flex h-7 w-7 items-center justify-center rounded"])}"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: type.icon,
                class: ["h-4 w-4", type.color]
              }, null, _parent2, _scopeId));
              _push2(`</div><span class="text-xs font-medium"${_scopeId}>${ssrInterpolate(type.label)}</span></button>`);
            });
            _push2(`<!--]--></div></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("movements.quantity"))} <span class="text-red-500"${_scopeId}>*</span></label><input${ssrRenderAttr("value", unref(form).quantity)} type="number" min="1" class="input font-mono" required${_scopeId}></div>`);
            if (unref(form).type === "in") {
              _push2(`<div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("movements.supplier"))}</label><select class="input"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).supplierId) ? ssrLooseContain(unref(form).supplierId, "") : ssrLooseEqual(unref(form).supplierId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("movements.select_optional"))}</option><!--[-->`);
              ssrRenderList(unref(suppliers), (supplier) => {
                _push2(`<option${ssrRenderAttr("value", supplier.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).supplierId) ? ssrLooseContain(unref(form).supplierId, supplier.id) : ssrLooseEqual(unref(form).supplierId, supplier.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(supplier.name)}</option>`);
              });
              _push2(`<!--]--></select></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("movements.reference"))}</label><input${ssrRenderAttr("value", unref(form).reference)} class="input"${ssrRenderAttr("placeholder", unref(t)("movements.reference_placeholder"))}${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("movements.notes"))}</label><textarea class="input min-h-[60px] resize-none"${ssrRenderAttr("placeholder", unref(t)("movements.notes_placeholder"))}${_scopeId}>${ssrInterpolate(unref(form).reason)}</textarea></div></form>`);
          } else {
            return [
              createVNode("form", {
                id: "movement-form",
                class: "space-y-4",
                onSubmit: withModifiers(createMovement, ["prevent"])
              }, [
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("movements.product")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(form).productId = $event,
                    class: "input",
                    required: ""
                  }, [
                    createVNode("option", { value: "" }, toDisplayString(unref(t)("movements.select_product_placeholder")), 1),
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(products), (product) => {
                      return openBlock(), createBlock("option", {
                        key: product.id,
                        value: product.id
                      }, toDisplayString(product.name) + " (" + toDisplayString(product.stockQuantity) + " " + toDisplayString(unref(t)("movements.in_stock")) + ") ", 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(form).productId]
                  ])
                ]),
                unref(productVariants).length > 0 ? (openBlock(), createBlock("div", { key: 0 }, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("products.variant")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(form).variantId = $event,
                    class: "input",
                    required: ""
                  }, [
                    createVNode("option", { value: "" }, toDisplayString(unref(t)("products.select_variant")), 1),
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(productVariants), (variant) => {
                      return openBlock(), createBlock("option", {
                        key: variant.id,
                        value: variant.id
                      }, toDisplayString(variant.name) + " (" + toDisplayString(variant.stockQuantity) + " " + toDisplayString(unref(t)("movements.in_stock")) + ") ", 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(form).variantId]
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("movements.type")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode("div", { class: "grid grid-cols-3 gap-2" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(movementTypes), (type) => {
                      return openBlock(), createBlock("button", {
                        key: type.value,
                        type: "button",
                        class: [
                          "flex flex-col items-center gap-1.5 rounded border p-3 transition-all",
                          unref(form).type === type.value ? `${type.bgColor} ${type.borderColor}` : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                        ],
                        onClick: ($event) => unref(form).type = type.value
                      }, [
                        createVNode("div", {
                          class: ["flex h-7 w-7 items-center justify-center rounded", unref(form).type === type.value ? type.bgColor : "bg-gray-100"]
                        }, [
                          createVNode(_component_Icon, {
                            name: type.icon,
                            class: ["h-4 w-4", type.color]
                          }, null, 8, ["name", "class"])
                        ], 2),
                        createVNode("span", { class: "text-xs font-medium" }, toDisplayString(type.label), 1)
                      ], 10, ["onClick"]);
                    }), 128))
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("movements.quantity")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).quantity = $event,
                    type: "number",
                    min: "1",
                    class: "input font-mono",
                    required: ""
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [
                      vModelText,
                      unref(form).quantity,
                      void 0,
                      { number: true }
                    ]
                  ])
                ]),
                unref(form).type === "in" ? (openBlock(), createBlock("div", { key: 1 }, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("movements.supplier")), 1),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(form).supplierId = $event,
                    class: "input"
                  }, [
                    createVNode("option", { value: "" }, toDisplayString(unref(t)("movements.select_optional")), 1),
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(suppliers), (supplier) => {
                      return openBlock(), createBlock("option", {
                        key: supplier.id,
                        value: supplier.id
                      }, toDisplayString(supplier.name), 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(form).supplierId]
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("movements.reference")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).reference = $event,
                    class: "input",
                    placeholder: unref(t)("movements.reference_placeholder")
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(form).reference]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("movements.notes")), 1),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(form).reason = $event,
                    class: "input min-h-[60px] resize-none",
                    placeholder: unref(t)("movements.notes_placeholder")
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(form).reason]
                  ])
                ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/movements/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-D7AvCMVe.mjs.map

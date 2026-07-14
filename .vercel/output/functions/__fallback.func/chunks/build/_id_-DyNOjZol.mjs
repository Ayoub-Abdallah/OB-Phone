import { a as useI18n, c as useRoute, f as useRouter, e as useFetch, _ as __nuxt_component_0$1, n as navigateTo } from './server.mjs';
import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { defineComponent, withAsyncContext, computed, ref, unref, withCtx, createVNode, createTextVNode, toDisplayString, isRef, watch, mergeProps, createBlock, createCommentVNode, openBlock, Fragment, renderList, withDirectives, vModelText, vModelCheckbox, vModelSelect, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { _ as __nuxt_component_2$1 } from './Modal-BZU919_X.mjs';
import { u as useToast } from './useToast-isk-SqHT.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ReturnForm",
  __ssrInlineRender: true,
  props: {
    sale: {},
    open: { type: Boolean }
  },
  emits: ["update:open", "processed"],
  setup(__props, { emit: __emit }) {
    const { t } = useI18n();
    const props = __props;
    const emit = __emit;
    const items = ref((props.sale?.items || []).map((it) => ({
      saleItemId: it.id,
      productId: it.productId,
      variantId: it.variantId,
      name: it.product?.name + (it.variant ? ` - ${it.variant.name}` : ""),
      unitPrice: it.unitPrice || 0,
      maxQuantity: it.quantity || 0,
      quantity: 0,
      restock: true
    })));
    watch(() => props.sale, (s) => {
      items.value = (s?.items || []).map((it) => ({
        saleItemId: it.id,
        productId: it.productId,
        variantId: it.variantId,
        name: it.product?.name + (it.variant ? ` - ${it.variant.name}` : ""),
        unitPrice: it.unitPrice || 0,
        maxQuantity: it.quantity || 0,
        quantity: 0,
        restock: true
      }));
      manualRefundAmount.value = null;
    });
    const manualRefundAmount = ref(null);
    const refundMethod = ref("cash");
    const processing = ref(false);
    const { showToast } = useToast();
    const selectedItems = computed(() => items.value.filter((i) => i.quantity > 0));
    const calculatedRefund = computed(() => {
      return selectedItems.value.reduce((sum, item) => {
        return sum + item.unitPrice * item.quantity;
      }, 0);
    });
    const refundAmount = computed({
      get: () => manualRefundAmount.value !== null ? manualRefundAmount.value : calculatedRefund.value,
      set: (val) => manualRefundAmount.value = val
    });
    async function submit(processNow = true) {
      if (selectedItems.value.length === 0) {
        showToast(t("returns.fields.select_one_item"), "error");
        return;
      }
      processing.value = true;
      try {
        const payload = {
          saleId: props.sale.id,
          items: selectedItems.value.map((i) => ({
            saleItemId: i.saleItemId,
            productId: i.productId,
            variantId: i.variantId,
            quantity: i.quantity,
            restock: i.restock
          })),
          reason: "Customer return",
          processNow
        };
        if (processNow && refundAmount.value > 0) {
          payload.refund = { amount: refundAmount.value, method: refundMethod.value };
        }
        const res = await $fetch("/api/returns", { method: "POST", body: payload });
        if (processNow) {
          await $fetch(`/api/returns/${res.id}/process`, {
            method: "POST",
            body: {
              refund: payload.refund,
              restock: selectedItems.value.some((i) => i.restock)
            }
          });
        }
        showToast(t("returns.fields.success"), "success");
        emit("update:open", false);
        emit("processed");
      } catch (e) {
        showToast(e?.message || t("returns.fields.error"), "error");
      } finally {
        processing.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(ssrRenderComponent(__nuxt_component_2$1, mergeProps({
        open: __props.open,
        title: unref(t)("returns.create"),
        size: "lg",
        "onUpdate:open": ($event) => _ctx.$emit("update:open", $event)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}><div class="space-y-2"${_scopeId}><h3 class="text-sm font-medium text-gray-700"${_scopeId}>${ssrInterpolate(unref(t)("returns.fields.select_items"))}</h3><!--[-->`);
            ssrRenderList(items.value, (it) => {
              _push2(`<div class="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"${_scopeId}><div class="flex-1"${_scopeId}><div class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(it.name)}</div><div class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("returns.fields.max_quantity"))}: ${ssrInterpolate(it.maxQuantity)} × ${ssrInterpolate(it.unitPrice.toFixed(2))} = ${ssrInterpolate((it.maxQuantity * it.unitPrice).toFixed(2))}</div></div><div class="w-32"${_scopeId}><label class="text-xs text-gray-600"${_scopeId}>${ssrInterpolate(unref(t)("returns.fields.quantity"))}</label><input type="number" min="0"${ssrRenderAttr("max", it.maxQuantity)}${ssrRenderAttr("value", it.quantity)} class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}></div><div class="w-28 flex items-center gap-2"${_scopeId}><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(it.restock) ? ssrLooseContain(it.restock, null) : it.restock) ? " checked" : ""} class="rounded border-gray-300"${_scopeId}><label class="text-sm text-gray-700"${_scopeId}>${ssrInterpolate(unref(t)("returns.fields.restock"))}</label></div></div>`);
            });
            _push2(`<!--]--></div>`);
            if (selectedItems.value.length > 0) {
              _push2(`<div class="bg-blue-50 border border-blue-200 rounded-lg p-4"${_scopeId}><h3 class="text-sm font-medium text-blue-800 mb-3"${_scopeId}>${ssrInterpolate(unref(t)("returns.fields.refund_details"))}</h3><div class="space-y-2 mb-3"${_scopeId}><div class="flex justify-between text-sm"${_scopeId}><span class="text-blue-700"${_scopeId}>${ssrInterpolate(unref(t)("returns.fields.items_returned"))}:</span><span class="font-medium text-blue-900"${_scopeId}>${ssrInterpolate(selectedItems.value.length)}</span></div><div class="flex justify-between text-sm"${_scopeId}><span class="text-blue-700"${_scopeId}>${ssrInterpolate(unref(t)("returns.fields.calculated_refund"))}:</span><span class="font-medium text-blue-900"${_scopeId}>${ssrInterpolate(calculatedRefund.value.toFixed(2))}</span></div></div><div class="grid grid-cols-2 gap-3"${_scopeId}><div${_scopeId}><label class="block text-sm text-blue-800 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("returns.fields.refund_amount"))} <span class="text-xs text-blue-600"${_scopeId}>(${ssrInterpolate(unref(t)("returns.fields.editable"))})</span></label><input type="number" step="0.01"${ssrRenderAttr("value", refundAmount.value)} class="w-full border border-blue-300 rounded-lg px-3 py-2 text-sm bg-white"${_scopeId}></div><div${_scopeId}><label class="block text-sm text-blue-800 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("returns.fields.refund_method"))}</label><select class="w-full border border-blue-300 rounded-lg px-3 py-2 text-sm bg-white"${_scopeId}><option value="cash"${ssrIncludeBooleanAttr(Array.isArray(refundMethod.value) ? ssrLooseContain(refundMethod.value, "cash") : ssrLooseEqual(refundMethod.value, "cash")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("sales.cash"))}</option><option value="card"${ssrIncludeBooleanAttr(Array.isArray(refundMethod.value) ? ssrLooseContain(refundMethod.value, "card") : ssrLooseEqual(refundMethod.value, "card")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("sales.card"))}</option><option value="bank_transfer"${ssrIncludeBooleanAttr(Array.isArray(refundMethod.value) ? ssrLooseContain(refundMethod.value, "bank_transfer") : ssrLooseEqual(refundMethod.value, "bank_transfer")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("sales.transfer"))}</option><option value="mobile"${ssrIncludeBooleanAttr(Array.isArray(refundMethod.value) ? ssrLooseContain(refundMethod.value, "mobile") : ssrLooseEqual(refundMethod.value, "mobile")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("sales.mobile") || "Mobile")}</option></select></div></div><p class="text-xs text-blue-600 mt-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:info",
                class: "h-3 w-3 inline mr-1"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("returns.fields.refund_info"))}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="flex justify-end gap-3 pt-4 border-t"${_scopeId}>`);
            _push2(ssrRenderComponent(__nuxt_component_2, {
              variant: "outline",
              onClick: ($event) => _ctx.$emit("update:open", false),
              disabled: processing.value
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
            _push2(ssrRenderComponent(__nuxt_component_2, {
              onClick: ($event) => submit(true),
              disabled: processing.value || selectedItems.value.length === 0
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (processing.value) {
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: "lucide:loader-2",
                      class: "h-4 w-4 mr-2 animate-spin"
                    }, null, _parent3, _scopeId2));
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(` ${ssrInterpolate(unref(t)("returns.actions.process_return"))}`);
                } else {
                  return [
                    processing.value ? (openBlock(), createBlock(_component_Icon, {
                      key: 0,
                      name: "lucide:loader-2",
                      class: "h-4 w-4 mr-2 animate-spin"
                    })) : createCommentVNode("", true),
                    createTextVNode(" " + toDisplayString(unref(t)("returns.actions.process_return")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                createVNode("div", { class: "space-y-2" }, [
                  createVNode("h3", { class: "text-sm font-medium text-gray-700" }, toDisplayString(unref(t)("returns.fields.select_items")), 1),
                  (openBlock(true), createBlock(Fragment, null, renderList(items.value, (it) => {
                    return openBlock(), createBlock("div", {
                      key: it.saleItemId,
                      class: "flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"
                    }, [
                      createVNode("div", { class: "flex-1" }, [
                        createVNode("div", { class: "font-medium text-gray-900" }, toDisplayString(it.name), 1),
                        createVNode("div", { class: "text-sm text-gray-500" }, toDisplayString(unref(t)("returns.fields.max_quantity")) + ": " + toDisplayString(it.maxQuantity) + " × " + toDisplayString(it.unitPrice.toFixed(2)) + " = " + toDisplayString((it.maxQuantity * it.unitPrice).toFixed(2)), 1)
                      ]),
                      createVNode("div", { class: "w-32" }, [
                        createVNode("label", { class: "text-xs text-gray-600" }, toDisplayString(unref(t)("returns.fields.quantity")), 1),
                        withDirectives(createVNode("input", {
                          type: "number",
                          min: "0",
                          max: it.maxQuantity,
                          "onUpdate:modelValue": ($event) => it.quantity = $event,
                          class: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm",
                          onInput: ($event) => manualRefundAmount.value = null
                        }, null, 40, ["max", "onUpdate:modelValue", "onInput"]), [
                          [
                            vModelText,
                            it.quantity,
                            void 0,
                            { number: true }
                          ]
                        ])
                      ]),
                      createVNode("div", { class: "w-28 flex items-center gap-2" }, [
                        withDirectives(createVNode("input", {
                          type: "checkbox",
                          "onUpdate:modelValue": ($event) => it.restock = $event,
                          class: "rounded border-gray-300"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelCheckbox, it.restock]
                        ]),
                        createVNode("label", { class: "text-sm text-gray-700" }, toDisplayString(unref(t)("returns.fields.restock")), 1)
                      ])
                    ]);
                  }), 128))
                ]),
                selectedItems.value.length > 0 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "bg-blue-50 border border-blue-200 rounded-lg p-4"
                }, [
                  createVNode("h3", { class: "text-sm font-medium text-blue-800 mb-3" }, toDisplayString(unref(t)("returns.fields.refund_details")), 1),
                  createVNode("div", { class: "space-y-2 mb-3" }, [
                    createVNode("div", { class: "flex justify-between text-sm" }, [
                      createVNode("span", { class: "text-blue-700" }, toDisplayString(unref(t)("returns.fields.items_returned")) + ":", 1),
                      createVNode("span", { class: "font-medium text-blue-900" }, toDisplayString(selectedItems.value.length), 1)
                    ]),
                    createVNode("div", { class: "flex justify-between text-sm" }, [
                      createVNode("span", { class: "text-blue-700" }, toDisplayString(unref(t)("returns.fields.calculated_refund")) + ":", 1),
                      createVNode("span", { class: "font-medium text-blue-900" }, toDisplayString(calculatedRefund.value.toFixed(2)), 1)
                    ])
                  ]),
                  createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                    createVNode("div", null, [
                      createVNode("label", { class: "block text-sm text-blue-800 mb-1" }, [
                        createTextVNode(toDisplayString(unref(t)("returns.fields.refund_amount")) + " ", 1),
                        createVNode("span", { class: "text-xs text-blue-600" }, "(" + toDisplayString(unref(t)("returns.fields.editable")) + ")", 1)
                      ]),
                      withDirectives(createVNode("input", {
                        type: "number",
                        step: "0.01",
                        "onUpdate:modelValue": ($event) => refundAmount.value = $event,
                        class: "w-full border border-blue-300 rounded-lg px-3 py-2 text-sm bg-white"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [
                          vModelText,
                          refundAmount.value,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", { class: "block text-sm text-blue-800 mb-1" }, toDisplayString(unref(t)("returns.fields.refund_method")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => refundMethod.value = $event,
                        class: "w-full border border-blue-300 rounded-lg px-3 py-2 text-sm bg-white"
                      }, [
                        createVNode("option", { value: "cash" }, toDisplayString(unref(t)("sales.cash")), 1),
                        createVNode("option", { value: "card" }, toDisplayString(unref(t)("sales.card")), 1),
                        createVNode("option", { value: "bank_transfer" }, toDisplayString(unref(t)("sales.transfer")), 1),
                        createVNode("option", { value: "mobile" }, toDisplayString(unref(t)("sales.mobile") || "Mobile"), 1)
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, refundMethod.value]
                      ])
                    ])
                  ]),
                  createVNode("p", { class: "text-xs text-blue-600 mt-2" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:info",
                      class: "h-3 w-3 inline mr-1"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("returns.fields.refund_info")), 1)
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "flex justify-end gap-3 pt-4 border-t" }, [
                  createVNode(__nuxt_component_2, {
                    variant: "outline",
                    onClick: ($event) => _ctx.$emit("update:open", false),
                    disabled: processing.value
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick", "disabled"]),
                  createVNode(__nuxt_component_2, {
                    onClick: ($event) => submit(true),
                    disabled: processing.value || selectedItems.value.length === 0
                  }, {
                    default: withCtx(() => [
                      processing.value ? (openBlock(), createBlock(_component_Icon, {
                        key: 0,
                        name: "lucide:loader-2",
                        class: "h-4 w-4 mr-2 animate-spin"
                      })) : createCommentVNode("", true),
                      createTextVNode(" " + toDisplayString(unref(t)("returns.actions.process_return")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick", "disabled"])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/returns/ReturnForm.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const ReturnForm = Object.assign(_sfc_main$1, { __name: "ReturnsReturnForm" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute();
    useRouter();
    const { showToast } = useToast();
    const saleId = route.params.id;
    const { data: sale, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(`/api/sales/${saleId}`, "$5Joyl0b7LZ")), __temp = await __temp, __restore(), __temp);
    const { data: returns } = ([__temp, __restore] = withAsyncContext(() => useFetch(`/api/returns?saleId=${saleId}`, "$lCRxlBTZ60")), __temp = await __temp, __restore(), __temp);
    const { data: settings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", "$C0WbvRw867")), __temp = await __temp, __restore(), __temp);
    const currency = computed(() => settings.value?.currency || "DZD");
    const formatCurrency = (value) => {
      return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: currency.value
      }).format(value);
    };
    const formatDate = (date) => {
      return new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(date));
    };
    const getStatusColor = (status) => {
      switch (status) {
        case "confirmed":
          return "bg-green-100 text-green-800";
        case "draft":
          return "bg-yellow-100 text-yellow-800";
        case "cancelled":
          return "bg-red-100 text-red-800";
        default:
          return "bg-gray-100 text-gray-800";
      }
    };
    const printInvoice = () => {
      (void 0).print();
    };
    const openReturn = ref(false);
    async function onProcessed() {
      await refresh();
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiButton = __nuxt_component_2;
      _push(`<!--[--><div class="space-y-6" data-v-dbfdeb93>`);
      if (unref(pending)) {
        _push(`<div class="flex items-center justify-center py-12" data-v-dbfdeb93>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-8 w-8 text-primary-600 animate-spin"
        }, null, _parent));
        _push(`</div>`);
      } else if (unref(error)) {
        _push(`<div class="bg-red-50 rounded-xl p-8 text-center" data-v-dbfdeb93>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:alert-circle",
          class: "h-12 w-12 text-red-400 mx-auto mb-4"
        }, null, _parent));
        _push(`<h3 class="text-lg font-medium text-red-800 mb-2" data-v-dbfdeb93>${ssrInterpolate(unref(t)("errors.sale_not_found"))}</h3><p class="text-sm text-red-600 mb-4" data-v-dbfdeb93>${ssrInterpolate(unref(t)("errors.sale_not_found_description"))}</p>`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))("/admin/sales")
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-left",
                class: "h-4 w-4 mr-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("sales.back_to_sales"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:arrow-left",
                  class: "h-4 w-4 mr-2"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("sales.back_to_sales")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else if (unref(sale)) {
        _push(`<div class="print:bg-white" data-v-dbfdeb93><div class="flex items-center justify-between print:hidden" data-v-dbfdeb93><div class="flex items-center gap-4" data-v-dbfdeb93>`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "ghost",
          size: "sm",
          onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))("/admin/sales")
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-left",
                class: "h-4 w-4"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:arrow-left",
                  class: "h-4 w-4"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div data-v-dbfdeb93><h1 class="text-2xl font-bold text-gray-900" data-v-dbfdeb93>${ssrInterpolate(unref(t)("sales.sale_details"))}</h1><p class="text-sm text-gray-500 font-mono" data-v-dbfdeb93>${ssrInterpolate(unref(sale).id)}</p></div></div><div class="flex items-center gap-3" data-v-dbfdeb93>`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          onClick: printInvoice
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:printer",
                class: "h-4 w-4 mr-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("app.print"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:printer",
                  class: "h-4 w-4 mr-2"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("app.print")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UiButton, {
          onClick: ($event) => openReturn.value = true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:corner-down-left",
                class: "h-4 w-4 mr-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("returns.create"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:corner-down-left",
                  class: "h-4 w-4 mr-2"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("returns.create")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div><div class="bg-white rounded-xl shadow-sm p-6 mt-6 print:shadow-none print:mt-0" data-v-dbfdeb93><div class="flex justify-between items-start mb-8 pb-6 border-b" data-v-dbfdeb93><div data-v-dbfdeb93><h2 class="text-xl font-bold text-gray-900" data-v-dbfdeb93>${ssrInterpolate(unref(t)("sales.invoice"))}</h2><p class="text-sm text-gray-500 mt-1" data-v-dbfdeb93>${ssrInterpolate(formatDate(unref(sale).createdAt))}</p></div><span class="${ssrRenderClass([getStatusColor(unref(sale).status), "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"])}" data-v-dbfdeb93>${ssrInterpolate(unref(t)(`sales.${unref(sale).status}`))}</span></div><div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" data-v-dbfdeb93><div data-v-dbfdeb93><h3 class="text-sm font-medium text-gray-500 mb-1" data-v-dbfdeb93>${ssrInterpolate(unref(t)("sales.sale_id"))}</h3><p class="font-mono text-sm" data-v-dbfdeb93>${ssrInterpolate(unref(sale).id)}</p></div><div data-v-dbfdeb93><h3 class="text-sm font-medium text-gray-500 mb-1" data-v-dbfdeb93>${ssrInterpolate(unref(t)("suppliers.title"))}</h3><p data-v-dbfdeb93>${ssrInterpolate(unref(sale).supplier?.name || "-")}</p></div>`);
        if (unref(sale).confirmedAt) {
          _push(`<div data-v-dbfdeb93><h3 class="text-sm font-medium text-gray-500 mb-1" data-v-dbfdeb93>${ssrInterpolate(unref(t)("sales.confirmed_at"))}</h3><p data-v-dbfdeb93>${ssrInterpolate(formatDate(unref(sale).confirmedAt))}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (unref(sale).clientName || unref(sale).clientInfo) {
          _push(`<div class="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-100" data-v-dbfdeb93><h3 class="text-sm font-medium text-blue-800 mb-2" data-v-dbfdeb93>${ssrInterpolate(unref(t)("sales.client_info"))}</h3>`);
          if (unref(sale).clientName) {
            _push(`<p class="font-medium text-blue-900" data-v-dbfdeb93>${ssrInterpolate(unref(sale).clientName)}</p>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(sale).clientInfo) {
            _push(`<p class="text-sm text-blue-700 mt-1 whitespace-pre-line" data-v-dbfdeb93>${ssrInterpolate(unref(sale).clientInfo)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(sale).notes) {
          _push(`<div class="mb-8 p-4 bg-gray-50 rounded-lg" data-v-dbfdeb93><h3 class="text-sm font-medium text-gray-700 mb-1" data-v-dbfdeb93>${ssrInterpolate(unref(t)("app.notes"))}</h3><p class="text-sm text-gray-600" data-v-dbfdeb93>${ssrInterpolate(unref(sale).notes)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="overflow-x-auto" data-v-dbfdeb93><table class="w-full" data-v-dbfdeb93><thead data-v-dbfdeb93><tr class="border-b" data-v-dbfdeb93><th class="py-3 px-4 text-left text-sm font-medium text-gray-500" data-v-dbfdeb93>${ssrInterpolate(unref(t)("products.product"))}</th><th class="py-3 px-4 text-left text-sm font-medium text-gray-500" data-v-dbfdeb93>SKU</th><th class="py-3 px-4 text-right text-sm font-medium text-gray-500" data-v-dbfdeb93>${ssrInterpolate(unref(t)("products.price"))}</th><th class="py-3 px-4 text-right text-sm font-medium text-gray-500" data-v-dbfdeb93>${ssrInterpolate(unref(t)("movements.quantity"))}</th><th class="py-3 px-4 text-right text-sm font-medium text-gray-500" data-v-dbfdeb93>${ssrInterpolate(unref(t)("sales.line_total"))}</th></tr></thead><tbody data-v-dbfdeb93><!--[-->`);
        ssrRenderList(unref(sale).items, (item) => {
          _push(`<tr class="border-b last:border-0" data-v-dbfdeb93><td class="py-3 px-4" data-v-dbfdeb93><span class="font-medium text-gray-900" data-v-dbfdeb93>${ssrInterpolate(item.product?.name || "Unknown")}</span>`);
          if (item.variant) {
            _push(`<span class="text-gray-500" data-v-dbfdeb93> - ${ssrInterpolate(item.variant.name)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td><td class="py-3 px-4 text-sm text-gray-500 font-mono" data-v-dbfdeb93>${ssrInterpolate(item.variant?.sku || item.product?.sku || "-")}</td><td class="py-3 px-4 text-right text-sm text-gray-600" data-v-dbfdeb93>${ssrInterpolate(formatCurrency(item.unitPrice))}</td><td class="py-3 px-4 text-right text-sm text-gray-600" data-v-dbfdeb93>${ssrInterpolate(item.quantity)}</td><td class="py-3 px-4 text-right font-medium text-gray-900" data-v-dbfdeb93>${ssrInterpolate(formatCurrency(item.lineTotal))}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div><div class="mt-8 pt-6 border-t" data-v-dbfdeb93><div class="flex justify-end" data-v-dbfdeb93><dl class="space-y-3 w-64" data-v-dbfdeb93><div class="flex justify-between" data-v-dbfdeb93><dt class="text-sm text-gray-500" data-v-dbfdeb93>${ssrInterpolate(unref(t)("sales.subtotal"))}</dt><dd class="text-sm font-medium text-gray-900" data-v-dbfdeb93>${ssrInterpolate(formatCurrency((unref(sale).totalAmount || 0) - (unref(sale).taxAmount || 0)))}</dd></div><div class="flex justify-between" data-v-dbfdeb93><dt class="text-sm text-gray-500" data-v-dbfdeb93>${ssrInterpolate(unref(t)("sales.tax"))}</dt><dd class="text-sm font-medium text-gray-900" data-v-dbfdeb93>${ssrInterpolate(formatCurrency(unref(sale).taxAmount || 0))}</dd></div><div class="flex justify-between pt-3 border-t" data-v-dbfdeb93><dt class="text-base font-bold text-gray-900" data-v-dbfdeb93>${ssrInterpolate(unref(t)("sales.total"))}</dt><dd class="text-base font-bold text-primary-600" data-v-dbfdeb93>${ssrInterpolate(formatCurrency(unref(sale).totalAmount || 0))}</dd></div></dl></div></div>`);
        if (unref(returns) && unref(returns).length > 0) {
          _push(`<div class="mt-8 pt-8 border-t print:hidden" data-v-dbfdeb93><h3 class="text-lg font-semibold text-gray-900 mb-4" data-v-dbfdeb93>${ssrInterpolate(unref(t)("returns.title"))}</h3><div class="space-y-4" data-v-dbfdeb93><!--[-->`);
          ssrRenderList(unref(returns), (returnRecord) => {
            _push(`<div class="p-4 border border-gray-200 rounded-lg" data-v-dbfdeb93><div class="flex items-center justify-between mb-3" data-v-dbfdeb93><div data-v-dbfdeb93><div class="font-mono text-sm text-gray-600" data-v-dbfdeb93>${ssrInterpolate(returnRecord.id)}</div><div class="text-sm text-gray-500" data-v-dbfdeb93>${ssrInterpolate(formatDate(returnRecord.createdAt))}</div></div><span class="${ssrRenderClass([{
              "bg-green-100 text-green-800": returnRecord.status === "processed",
              "bg-yellow-100 text-yellow-800": returnRecord.status === "pending",
              "bg-gray-100 text-gray-800": returnRecord.status === "cancelled"
            }, "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"])}" data-v-dbfdeb93>${ssrInterpolate(unref(t)(`returns.status.${returnRecord.status}`))}</span></div>`);
            if (returnRecord.items && returnRecord.items.length > 0) {
              _push(`<div class="space-y-2" data-v-dbfdeb93><!--[-->`);
              ssrRenderList(returnRecord.items, (item) => {
                _push(`<div class="flex items-center justify-between text-sm" data-v-dbfdeb93><div class="flex-1" data-v-dbfdeb93><span class="font-medium" data-v-dbfdeb93>${ssrInterpolate(item.product?.name || "Product")}</span>`);
                if (item.variant) {
                  _push(`<span class="text-gray-500" data-v-dbfdeb93> - ${ssrInterpolate(item.variant.name)}</span>`);
                } else {
                  _push(`<!---->`);
                }
                _push(`</div><div class="flex items-center gap-4 text-gray-600" data-v-dbfdeb93><span data-v-dbfdeb93>Qty: ${ssrInterpolate(item.quantity)}</span><span class="font-medium" data-v-dbfdeb93>${ssrInterpolate(formatCurrency(item.lineTotal || 0))}</span></div></div>`);
              });
              _push(`<!--]--></div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`<div class="mt-3 pt-3 border-t flex justify-between items-center" data-v-dbfdeb93><div class="text-sm text-gray-600" data-v-dbfdeb93>${ssrInterpolate(returnRecord.reason || unref(t)("returns.type." + returnRecord.type))} `);
            if (returnRecord.restocked) {
              _push(`<span class="ml-2 text-green-600" data-v-dbfdeb93>• ${ssrInterpolate(unref(t)("returns.fields.restock"))}</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div><div class="text-right" data-v-dbfdeb93><div class="text-sm font-semibold text-gray-900" data-v-dbfdeb93>${ssrInterpolate(formatCurrency(returnRecord.totalAmount || 0))}</div>`);
            if (returnRecord.refundedAmount > 0) {
              _push(`<div class="text-xs text-gray-600" data-v-dbfdeb93>${ssrInterpolate(unref(t)("returns.fields.refund_amount"))}: ${ssrInterpolate(formatCurrency(returnRecord.refundedAmount))}</div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div></div></div>`);
          });
          _push(`<!--]--></div>`);
          if (unref(returns).filter((r) => r.status === "processed").length > 0) {
            _push(`<div class="mt-4 p-3 bg-red-50 rounded-lg border border-red-200" data-v-dbfdeb93><div class="flex justify-between text-sm" data-v-dbfdeb93><span class="font-medium text-red-800" data-v-dbfdeb93>${ssrInterpolate(unref(t)("returns.title"))} (${ssrInterpolate(unref(t)("returns.status.processed"))})</span><span class="font-semibold text-red-900" data-v-dbfdeb93> -${ssrInterpolate(formatCurrency(unref(returns).filter((r) => r.status === "processed").reduce((sum, r) => sum + (r.totalAmount || 0), 0)))}</span></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(ReturnForm, {
        sale: unref(sale),
        open: unref(openReturn),
        "onUpdate:open": ($event) => isRef(openReturn) ? openReturn.value = $event : null,
        onProcessed
      }, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/sales/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _id_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-dbfdeb93"]]);

export { _id_ as default };
//# sourceMappingURL=_id_-DyNOjZol.mjs.map

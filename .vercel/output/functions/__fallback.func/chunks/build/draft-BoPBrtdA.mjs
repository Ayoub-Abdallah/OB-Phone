import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, f as useRouter, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2$1 } from './Modal-BZU919_X.mjs';
import { defineComponent, withAsyncContext, computed, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, createBlock, createCommentVNode, openBlock, withDirectives, isRef, Fragment, renderList, vModelSelect, vModelText, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderClass } from 'vue/server-renderer';
import { u as useToast } from './useToast-isk-SqHT.mjs';
import { u as useSaleDraft } from './useSaleDraft-Bwe3ag15.mjs';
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
  __name: "draft",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const router = useRouter();
    const { showToast } = useToast();
    const saleDraft = useSaleDraft();
    const {
      items,
      selectedSupplierId,
      notes,
      subtotal,
      taxTotal,
      total,
      itemCount,
      clearDraft,
      removeItem,
      updateQuantity,
      updateItemPrice
    } = saleDraft;
    const { data: suppliersData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/suppliers", "$q_zxOdQUIN")), __temp = await __temp, __restore(), __temp);
    const suppliers = computed(() => suppliersData.value || []);
    const { data: customersData, refresh: refreshCustomers } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/customers", "$BfwAyrFetB")), __temp = await __temp, __restore(), __temp);
    const customers = computed(() => customersData.value || []);
    const { data: settings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", "$0oEC2WlXjS")), __temp = await __temp, __restore(), __temp);
    const currency = computed(() => settings.value?.currency || "DZD");
    const confirming = ref(false);
    const showClearConfirm = ref(false);
    const showConfirmModal = ref(false);
    const clientName = ref("");
    const clientInfo = ref("");
    const paymentType = ref("immediate");
    const customerSearchQuery = ref("");
    const selectedCustomerId = ref(null);
    const isCustomerDropdownOpen = ref(false);
    const paidAmount = ref(0);
    const paymentMethod = ref("cash");
    const dueDate = ref("");
    const showNewCustomerForm = ref(false);
    const newCustomerName = ref("");
    const newCustomerPhone = ref("");
    const editableFinalAmount = ref(0);
    const isEditingFinalAmount = ref(false);
    const filteredCustomers = computed(() => {
      if (!customerSearchQuery.value.trim()) {
        return customers.value || [];
      }
      const query = customerSearchQuery.value.toLowerCase();
      return (customers.value || []).filter(
        (c) => c.name.toLowerCase().includes(query) || c.phone && c.phone.includes(query) || c.email && c.email.toLowerCase().includes(query)
      );
    });
    computed(() => {
      if (paymentType.value === "immediate") return "paid";
      if (paidAmount.value >= finalAmount.value) return "paid";
      if (paidAmount.value > 0) return "partial";
      return "unpaid";
    });
    const finalAmount = computed(() => {
      if (paymentType.value === "credit" && isEditingFinalAmount.value) {
        return editableFinalAmount.value;
      }
      return total.value;
    });
    const outstandingBalance = computed(() => {
      if (paymentType.value === "immediate") return 0;
      return Math.max(0, finalAmount.value - paidAmount.value);
    });
    const selectedCustomer = computed(
      () => customers.value.find((c) => c.id === selectedCustomerId.value)
    );
    const paymentMethods = [
      { value: "cash", label: "Cash" },
      { value: "card", label: "Card" },
      { value: "bank_transfer", label: "Bank Transfer" },
      { value: "mobile", label: "Mobile Payment" },
      { value: "check", label: "Check" },
      { value: "other", label: "Other" }
    ];
    const formatCurrency = (value) => {
      return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: currency.value
      }).format(value);
    };
    const openConfirmModal = () => {
      if (items.value.length === 0) {
        showToast(t("sales.no_items_error"), "error");
        return;
      }
      paymentType.value = "immediate";
      paidAmount.value = 0;
      editableFinalAmount.value = total.value;
      isEditingFinalAmount.value = false;
      selectedCustomerId.value = null;
      customerSearchQuery.value = "";
      showConfirmModal.value = true;
    };
    const selectCustomer = (customer) => {
      selectedCustomerId.value = customer.id;
      customerSearchQuery.value = customer.name;
      isCustomerDropdownOpen.value = false;
    };
    const clearCustomerSelection = () => {
      selectedCustomerId.value = null;
      customerSearchQuery.value = "";
    };
    const setPaymentType = (type) => {
      paymentType.value = type;
      if (type === "immediate") {
        paidAmount.value = total.value;
        isEditingFinalAmount.value = false;
      } else {
        paidAmount.value = 0;
        editableFinalAmount.value = total.value;
      }
    };
    const enableFinalAmountEdit = () => {
      editableFinalAmount.value = total.value;
      isEditingFinalAmount.value = true;
    };
    const createQuickCustomer = async () => {
      if (!newCustomerName.value.trim()) {
        showToast(t("sales.enter_customer_name"), "warning");
        return;
      }
      try {
        const response = await $fetch("/api/customers", {
          method: "POST",
          body: {
            name: newCustomerName.value,
            phone: newCustomerPhone.value || null
          }
        });
        await refreshCustomers();
        selectedCustomerId.value = response.id;
        customerSearchQuery.value = newCustomerName.value;
        showNewCustomerForm.value = false;
        newCustomerName.value = "";
        newCustomerPhone.value = "";
        showToast(t("customers.customer_created"), "success");
      } catch (error) {
        console.error("Failed to create customer:", error);
        showToast(t("customers.customer_create_error"), "error");
      }
    };
    const canConfirmSale = computed(() => {
      if (paymentType.value === "credit" && !selectedCustomerId.value) {
        return false;
      }
      return true;
    });
    const confirmSale = async () => {
      if (paymentType.value === "credit" && !selectedCustomerId.value) {
        showToast(t("sales.credit_requires_customer"), "error");
        return;
      }
      confirming.value = true;
      try {
        const actualPaidAmount = paymentType.value === "immediate" ? total.value : paidAmount.value;
        const actualFinalAmount = paymentType.value === "credit" && isEditingFinalAmount.value ? editableFinalAmount.value : total.value;
        const draftResponse = await $fetch("/api/sales", {
          method: "POST",
          body: {
            supplierId: selectedSupplierId.value || void 0,
            notes: notes.value || void 0,
            items: items.value.map((item) => ({
              productId: item.productId,
              variantId: item.variantId || null,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              unitCost: item.unitCost,
              taxRate: item.taxRate || 0
            }))
          }
        });
        await $fetch(`/api/sales/${draftResponse.id}/confirm`, {
          method: "POST",
          body: {
            clientName: clientName.value || selectedCustomer.value?.name || void 0,
            clientInfo: clientInfo.value || void 0,
            customerId: selectedCustomerId.value || void 0,
            paidAmount: actualPaidAmount,
            finalAmount: actualFinalAmount,
            paymentMethod: paymentMethod.value,
            paymentType: paymentType.value,
            dueDate: dueDate.value || void 0
          }
        });
        showToast(
          paymentType.value === "immediate" ? t("sales.sale_confirmed_paid") : t("sales.sale_confirmed_credit"),
          "success"
        );
        clearDraft();
        clientName.value = "";
        clientInfo.value = "";
        selectedCustomerId.value = null;
        customerSearchQuery.value = "";
        paidAmount.value = 0;
        dueDate.value = "";
        showConfirmModal.value = false;
        router.push("/admin/sales");
      } catch (error) {
        console.error("Failed to confirm sale:", error);
        showToast(error.data?.message || t("sales.confirm_error"), "error");
      } finally {
        confirming.value = false;
      }
    };
    const handleClearDraft = () => {
      clearDraft();
      showClearConfirm.value = false;
      showToast(t("sales.draft_cleared"), "success");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_UiButton = __nuxt_component_2;
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiModal = __nuxt_component_2$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-gray-900">${ssrInterpolate(unref(t)("sales.current_draft"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("sales.draft_description"))}</p></div><div class="flex items-center gap-3">`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/stock/scan" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, { variant: "outline" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:plus",
                    class: "h-4 w-4 mr-2"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(unref(t)("sales.add_items"))}`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:plus",
                      class: "h-4 w-4 mr-2"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("sales.add_items")), 1)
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
                    name: "lucide:plus",
                    class: "h-4 w-4 mr-2"
                  }),
                  createTextVNode(" " + toDisplayString(unref(t)("sales.add_items")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if (!unref(items) || unref(items).length === 0) {
        _push(`<div class="bg-white rounded-xl p-12 text-center">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:shopping-cart",
          class: "h-16 w-16 text-gray-300 mx-auto mb-4"
        }, null, _parent));
        _push(`<h3 class="text-lg font-medium text-gray-900 mb-2">${ssrInterpolate(unref(t)("sales.empty_draft"))}</h3><p class="text-sm text-gray-500 mb-6">${ssrInterpolate(unref(t)("sales.empty_draft_description"))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/stock/scan" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UiButton, { variant: "primary" }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: "lucide:scan-barcode",
                      class: "h-4 w-4 mr-2"
                    }, null, _parent3, _scopeId2));
                    _push3(` ${ssrInterpolate(unref(t)("nav.scan"))}`);
                  } else {
                    return [
                      createVNode(_component_Icon, {
                        name: "lucide:scan-barcode",
                        class: "h-4 w-4 mr-2"
                      }),
                      createTextVNode(" " + toDisplayString(unref(t)("nav.scan")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_UiButton, { variant: "primary" }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: "lucide:scan-barcode",
                      class: "h-4 w-4 mr-2"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("nav.scan")), 1)
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else if (unref(items) && unref(items).length > 0) {
        _push(`<div class="grid grid-cols-1 lg:grid-cols-3 gap-6"><div class="lg:col-span-2 space-y-4"><div class="bg-white rounded-xl shadow-sm overflow-hidden"><div class="px-4 py-3 bg-gray-50 border-b"><h3 class="font-medium text-gray-900">${ssrInterpolate(unref(t)("sales.sale_items"))} (${ssrInterpolate(unref(itemCount))}) </h3></div><ul class="divide-y divide-gray-100"><!--[-->`);
        ssrRenderList(unref(items), (item) => {
          _push(`<li class="p-4 hover:bg-gray-50"><div class="flex items-start gap-4"><div class="flex-1 min-w-0"><h4 class="font-medium text-gray-900 truncate">${ssrInterpolate(item.productName)} `);
          if (item.variantName) {
            _push(`<span class="text-gray-500 font-normal"> - ${ssrInterpolate(item.variantName)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</h4><p class="text-sm text-gray-500"> SKU: ${ssrInterpolate(item.sku || "-")}</p><div class="flex items-center gap-1 mt-1"><span class="text-sm text-gray-500">${ssrInterpolate(unref(t)("products.price"))}:</span><input type="number"${ssrRenderAttr("value", item.unitPrice)} min="0" step="0.01" class="w-24 text-sm text-primary-600 font-medium border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"><span class="text-sm text-gray-400">/ ${ssrInterpolate(unref(t)("products.unit"))}</span></div></div><div class="flex items-center gap-2"><button type="button" class="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:minus",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</button><input type="number"${ssrRenderAttr("value", item.quantity)} min="1" class="w-16 text-center border rounded-lg py-1.5 text-sm"><button type="button" class="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:plus",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</button></div><div class="text-right"><p class="font-semibold text-gray-900">${ssrInterpolate(formatCurrency(item.lineTotal))}</p></div><button type="button" class="p-1.5 rounded-lg text-red-500 hover:bg-red-50">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:trash-2",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</button></div></li>`);
        });
        _push(`<!--]--></ul></div></div><div class="space-y-4"><div class="bg-white rounded-xl shadow-sm p-4"><label class="block text-sm font-medium text-gray-700 mb-2">${ssrInterpolate(unref(t)("suppliers.title"))} (${ssrInterpolate(unref(t)("sales.optional"))}) </label><select class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(selectedSupplierId)) ? ssrLooseContain(unref(selectedSupplierId), null) : ssrLooseEqual(unref(selectedSupplierId), null)) ? " selected" : ""}>${ssrInterpolate(unref(t)("sales.no_supplier"))}</option><!--[-->`);
        ssrRenderList(unref(suppliers), (supplier) => {
          _push(`<option${ssrRenderAttr("value", supplier.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(selectedSupplierId)) ? ssrLooseContain(unref(selectedSupplierId), supplier.id) : ssrLooseEqual(unref(selectedSupplierId), supplier.id)) ? " selected" : ""}>${ssrInterpolate(supplier.name)}</option>`);
        });
        _push(`<!--]--></select></div><div class="bg-white rounded-xl shadow-sm p-4"><label class="block text-sm font-medium text-gray-700 mb-2">${ssrInterpolate(unref(t)("app.notes"))}</label><textarea rows="3" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"${ssrRenderAttr("placeholder", unref(t)("sales.notes_placeholder"))}>${ssrInterpolate(unref(notes))}</textarea></div><div class="bg-white rounded-xl shadow-sm p-4"><h3 class="font-medium text-gray-900 mb-4">${ssrInterpolate(unref(t)("sales.summary"))}</h3><dl class="space-y-3"><div class="flex justify-between"><dt class="text-sm text-gray-500">${ssrInterpolate(unref(t)("sales.subtotal"))}</dt><dd class="text-sm font-medium text-gray-900">${ssrInterpolate(formatCurrency(unref(subtotal)))}</dd></div><div class="flex justify-between"><dt class="text-sm text-gray-500">${ssrInterpolate(unref(t)("sales.tax"))}</dt><dd class="text-sm font-medium text-gray-900">${ssrInterpolate(formatCurrency(unref(taxTotal)))}</dd></div><div class="flex justify-between pt-3 border-t"><dt class="text-base font-medium text-gray-900">${ssrInterpolate(unref(t)("sales.total"))}</dt><dd class="text-base font-bold text-primary-600">${ssrInterpolate(formatCurrency(unref(total)))}</dd></div></dl></div><div class="space-y-3">`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "primary",
          class: "w-full",
          onClick: openConfirmModal
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:check",
                class: "h-4 w-4 mr-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("sales.confirm_sale"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:check",
                  class: "h-4 w-4 mr-2"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("sales.confirm_sale")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          class: "w-full text-red-600 hover:bg-red-50",
          onClick: ($event) => showClearConfirm.value = true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:trash",
                class: "h-4 w-4 mr-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("sales.clear_draft"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:trash",
                  class: "h-4 w-4 mr-2"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("sales.clear_draft")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UiModal, {
        show: unref(showConfirmModal),
        title: unref(t)("sales.confirm_sale"),
        size: "lg",
        onClose: ($event) => showConfirmModal.value = false
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-end gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "outline",
              onClick: ($event) => showConfirmModal.value = false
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
              variant: unref(paymentType) === "immediate" ? "primary" : "warning",
              loading: unref(confirming),
              disabled: !unref(canConfirmSale),
              onClick: confirmSale
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: unref(paymentType) === "immediate" ? "lucide:check" : "lucide:clock",
                    class: "h-4 w-4 mr-2"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(unref(paymentType) === "immediate" ? unref(t)("sales.confirm_paid") : unref(t)("sales.confirm_credit"))}`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: unref(paymentType) === "immediate" ? "lucide:check" : "lucide:clock",
                      class: "h-4 w-4 mr-2"
                    }, null, 8, ["name"]),
                    createTextVNode(" " + toDisplayString(unref(paymentType) === "immediate" ? unref(t)("sales.confirm_paid") : unref(t)("sales.confirm_credit")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex justify-end gap-3" }, [
                createVNode(_component_UiButton, {
                  variant: "outline",
                  onClick: ($event) => showConfirmModal.value = false
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_UiButton, {
                  variant: unref(paymentType) === "immediate" ? "primary" : "warning",
                  loading: unref(confirming),
                  disabled: !unref(canConfirmSale),
                  onClick: confirmSale
                }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: unref(paymentType) === "immediate" ? "lucide:check" : "lucide:clock",
                      class: "h-4 w-4 mr-2"
                    }, null, 8, ["name"]),
                    createTextVNode(" " + toDisplayString(unref(paymentType) === "immediate" ? unref(t)("sales.confirm_paid") : unref(t)("sales.confirm_credit")), 1)
                  ]),
                  _: 1
                }, 8, ["variant", "loading", "disabled"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-5"${_scopeId}><div class="bg-gray-50 rounded-lg p-4"${_scopeId}><div class="flex justify-between mb-2"${_scopeId}><span class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("sales.sale_items"))}</span><span class="text-sm font-medium"${_scopeId}>${ssrInterpolate(unref(itemCount))} ${ssrInterpolate(unref(t)("products.unit"))}</span></div><div class="flex justify-between"${_scopeId}><span class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(unref(t)("sales.total"))}</span><span class="text-lg font-bold text-primary-600"${_scopeId}>${ssrInterpolate(formatCurrency(unref(total)))}</span></div></div><div class="border rounded-lg overflow-hidden"${_scopeId}><div class="grid grid-cols-2"${_scopeId}><button type="button" class="${ssrRenderClass([
              "py-4 px-4 text-center transition-colors font-medium",
              unref(paymentType) === "immediate" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            ])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:banknote",
              class: "h-5 w-5 mx-auto mb-1"
            }, null, _parent2, _scopeId));
            _push2(`<div class="text-sm"${_scopeId}>${ssrInterpolate(unref(t)("sales.immediate_payment"))}</div><div class="text-xs opacity-75"${_scopeId}>${ssrInterpolate(unref(t)("sales.immediate_payment_desc"))}</div></button><button type="button" class="${ssrRenderClass([
              "py-4 px-4 text-center transition-colors font-medium border-l",
              unref(paymentType) === "credit" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            ])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:clock",
              class: "h-5 w-5 mx-auto mb-1"
            }, null, _parent2, _scopeId));
            _push2(`<div class="text-sm"${_scopeId}>${ssrInterpolate(unref(t)("sales.credit_sale"))}</div><div class="text-xs opacity-75"${_scopeId}>${ssrInterpolate(unref(t)("sales.credit_sale_desc"))}</div></button></div></div>`);
            if (unref(paymentType) === "immediate") {
              _push2(`<div class="bg-green-50 border border-green-200 rounded-lg p-4"${_scopeId}><div class="flex items-center gap-2 text-green-700 mb-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:check-circle",
                class: "h-5 w-5"
              }, null, _parent2, _scopeId));
              _push2(`<span class="font-medium"${_scopeId}>${ssrInterpolate(unref(t)("sales.full_payment_received"))}</span></div><p class="text-sm text-green-600"${_scopeId}>${ssrInterpolate(unref(t)("sales.amount"))}: <strong${_scopeId}>${ssrInterpolate(formatCurrency(unref(total)))}</strong></p><div class="mt-3"${_scopeId}><label class="block text-sm text-green-700 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("sales.payment_method"))}</label><select class="w-full border border-green-300 rounded-lg px-3 py-2 text-sm bg-white"${_scopeId}><!--[-->`);
              ssrRenderList(paymentMethods, (method) => {
                _push2(`<option${ssrRenderAttr("value", method.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(paymentMethod)) ? ssrLooseContain(unref(paymentMethod), method.value) : ssrLooseEqual(unref(paymentMethod), method.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(method.label)}</option>`);
              });
              _push2(`<!--]--></select></div><div class="mt-3"${_scopeId}><label class="block text-sm text-green-700 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("sales.customer"))} (${ssrInterpolate(unref(t)("sales.optional"))}) </label><div class="customer-search-container relative"${_scopeId}><input${ssrRenderAttr("value", unref(customerSearchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("sales.search_customer"))} class="w-full border border-green-300 rounded-lg px-3 py-2 text-sm bg-white"${_scopeId}>`);
              if (unref(isCustomerDropdownOpen) && unref(filteredCustomers).length > 0) {
                _push2(`<div class="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto"${_scopeId}><!--[-->`);
                ssrRenderList(unref(filteredCustomers), (customer) => {
                  _push2(`<button type="button" class="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 flex justify-between items-center"${_scopeId}><span${_scopeId}>${ssrInterpolate(customer.name)}</span><span class="text-gray-400 text-xs"${_scopeId}>${ssrInterpolate(customer.phone || "")}</span></button>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (unref(selectedCustomer)) {
                _push2(`<div class="mt-2 flex items-center gap-2 text-sm text-green-600"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:user-check",
                  class: "h-4 w-4"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(selectedCustomer).name)} <button type="button" class="text-red-500 hover:text-red-600"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:x",
                  class: "h-4 w-4"
                }, null, _parent2, _scopeId));
                _push2(`</button></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(paymentType) === "credit") {
              _push2(`<div class="space-y-4"${_scopeId}><div class="bg-orange-50 border border-orange-200 rounded-lg p-4"${_scopeId}><div class="flex items-center gap-2 text-orange-700 mb-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:user",
                class: "h-5 w-5"
              }, null, _parent2, _scopeId));
              _push2(`<span class="font-medium"${_scopeId}>${ssrInterpolate(unref(t)("sales.select_customer_required"))}</span></div><div class="customer-search-container relative"${_scopeId}><div class="flex gap-2"${_scopeId}><div class="flex-1 relative"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:search",
                class: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              }, null, _parent2, _scopeId));
              _push2(`<input${ssrRenderAttr("value", unref(customerSearchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("sales.search_customer_name_phone"))} class="w-full border border-orange-300 rounded-lg pl-9 pr-3 py-2 text-sm bg-white"${_scopeId}></div><button type="button" class="px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:user-plus",
                class: "h-4 w-4"
              }, null, _parent2, _scopeId));
              _push2(`</button></div>`);
              if (unref(isCustomerDropdownOpen) && unref(filteredCustomers).length > 0 && !unref(selectedCustomerId)) {
                _push2(`<div class="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto"${_scopeId}><!--[-->`);
                ssrRenderList(unref(filteredCustomers), (customer) => {
                  _push2(`<button type="button" class="w-full px-3 py-2 text-left text-sm hover:bg-orange-50 flex justify-between items-center border-b last:border-b-0"${_scopeId}><div${_scopeId}><div class="font-medium"${_scopeId}>${ssrInterpolate(customer.name)}</div><div class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(customer.phone || customer.email || "")}</div></div>`);
                  if (customer.currentBalance > 0) {
                    _push2(`<div class="text-xs text-orange-600"${_scopeId}>${ssrInterpolate(unref(t)("credit.balance"))}: ${ssrInterpolate(formatCurrency(customer.currentBalance))}</div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</button>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (unref(selectedCustomer)) {
                _push2(`<div class="mt-3 bg-white rounded-lg p-3 border border-orange-200"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:user-check",
                  class: "h-5 w-5 text-green-500"
                }, null, _parent2, _scopeId));
                _push2(`<div${_scopeId}><div class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(unref(selectedCustomer).name)}</div><div class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(selectedCustomer).phone || unref(selectedCustomer).email || "")}</div></div></div><button type="button" class="text-gray-400 hover:text-red-500"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:x",
                  class: "h-5 w-5"
                }, null, _parent2, _scopeId));
                _push2(`</button></div>`);
                if (unref(selectedCustomer).currentBalance > 0) {
                  _push2(`<div class="mt-2 text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_Icon, {
                    name: "lucide:alert-circle",
                    class: "inline h-3 w-3 mr-1"
                  }, null, _parent2, _scopeId));
                  _push2(` ${ssrInterpolate(unref(t)("sales.existing_balance"))}: ${ssrInterpolate(formatCurrency(unref(selectedCustomer).currentBalance))}</div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(showNewCustomerForm)) {
                _push2(`<div class="mt-3 bg-white rounded-lg p-3 border border-orange-200 space-y-2"${_scopeId}><div class="text-sm font-medium text-gray-700 mb-2"${_scopeId}>${ssrInterpolate(unref(t)("sales.add_new_customer"))}</div><input${ssrRenderAttr("value", unref(newCustomerName))} type="text"${ssrRenderAttr("placeholder", unref(t)("credit.customer_name") + " *")} class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}><div class="flex gap-2"${_scopeId}><input${ssrRenderAttr("value", unref(newCustomerPhone))} type="text"${ssrRenderAttr("placeholder", unref(t)("credit.phone"))} class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}><button type="button" class="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600"${_scopeId}>${ssrInterpolate(unref(t)("common.add"))}</button></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (!unref(selectedCustomerId)) {
                _push2(`<div class="mt-2 text-xs text-red-500"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:alert-triangle",
                  class: "inline h-3 w-3 mr-1"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(t)("sales.credit_requires_customer"))}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="bg-white border rounded-lg p-4"${_scopeId}><div class="flex items-center justify-between mb-3"${_scopeId}><span class="font-medium text-gray-700"${_scopeId}>${ssrInterpolate(unref(t)("sales.final_amount"))}</span>`);
              if (!unref(isEditingFinalAmount)) {
                _push2(`<button type="button" class="text-sm text-blue-600 hover:text-blue-700"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:edit-2",
                  class: "inline h-3 w-3 mr-1"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(t)("sales.edit_for_discount"))}</button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (unref(isEditingFinalAmount)) {
                _push2(`<div class="space-y-2"${_scopeId}><input${ssrRenderAttr("value", unref(editableFinalAmount))} type="number" step="0.01" min="0"${ssrRenderAttr("max", unref(total))} class="w-full border border-gray-300 rounded-lg px-3 py-2 text-lg font-bold text-center"${_scopeId}>`);
                if (unref(editableFinalAmount) < unref(total)) {
                  _push2(`<div class="text-xs text-green-600 text-center"${_scopeId}>${ssrInterpolate(unref(t)("sales.discount_applied"))}: ${ssrInterpolate(formatCurrency(unref(total) - unref(editableFinalAmount)))}</div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<div class="text-2xl font-bold text-center text-gray-900"${_scopeId}>${ssrInterpolate(formatCurrency(unref(total)))}</div>`);
              }
              _push2(`</div><div class="bg-white border rounded-lg p-4"${_scopeId}><div class="flex items-center justify-between mb-3"${_scopeId}><span class="font-medium text-gray-700"${_scopeId}>${ssrInterpolate(unref(t)("sales.advance_payment"))}</span><span class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("sales.optional"))}</span></div><div class="flex gap-2"${_scopeId}><input${ssrRenderAttr("value", unref(paidAmount))} type="number" step="0.01" min="0"${ssrRenderAttr("max", unref(finalAmount))}${ssrRenderAttr("placeholder", unref(t)("sales.enter_amount"))} class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}><select class="border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}><!--[-->`);
              ssrRenderList(paymentMethods, (method) => {
                _push2(`<option${ssrRenderAttr("value", method.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(paymentMethod)) ? ssrLooseContain(unref(paymentMethod), method.value) : ssrLooseEqual(unref(paymentMethod), method.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(method.label)}</option>`);
              });
              _push2(`<!--]--></select></div></div><div class="bg-red-50 border border-red-200 rounded-lg p-4"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><span class="text-sm text-red-700 font-medium"${_scopeId}>${ssrInterpolate(unref(t)("sales.outstanding_balance"))}</span><p class="text-xs text-red-600"${_scopeId}>${ssrInterpolate(unref(t)("sales.to_be_paid_later"))}</p></div><span class="text-xl font-bold text-red-600"${_scopeId}>${ssrInterpolate(formatCurrency(unref(outstandingBalance)))}</span></div></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("sales.due_date"))} (${ssrInterpolate(unref(t)("sales.optional"))}) </label><input${ssrRenderAttr("value", unref(dueDate))} type="date" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"${_scopeId}></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(paymentType) === "immediate" && !unref(selectedCustomerId)) {
              _push2(`<div class="border-t pt-4"${_scopeId}><h4 class="text-sm font-medium text-gray-700 mb-3"${_scopeId}>${ssrInterpolate(unref(t)("sales.client_info"))} (${ssrInterpolate(unref(t)("sales.optional"))}) </h4><div class="space-y-3"${_scopeId}><div${_scopeId}><label class="block text-sm text-gray-600 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("sales.client_name"))}</label><input${ssrRenderAttr("value", unref(clientName))} type="text"${ssrRenderAttr("placeholder", unref(t)("sales.client_name_placeholder"))} class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"${_scopeId}></div><div${_scopeId}><label class="block text-sm text-gray-600 mb-1"${_scopeId}>${ssrInterpolate(unref(t)("sales.client_details"))}</label><textarea rows="2"${ssrRenderAttr("placeholder", unref(t)("sales.client_details_placeholder"))} class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"${_scopeId}>${ssrInterpolate(unref(clientInfo))}</textarea></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-5" }, [
                createVNode("div", { class: "bg-gray-50 rounded-lg p-4" }, [
                  createVNode("div", { class: "flex justify-between mb-2" }, [
                    createVNode("span", { class: "text-sm text-gray-500" }, toDisplayString(unref(t)("sales.sale_items")), 1),
                    createVNode("span", { class: "text-sm font-medium" }, toDisplayString(unref(itemCount)) + " " + toDisplayString(unref(t)("products.unit")), 1)
                  ]),
                  createVNode("div", { class: "flex justify-between" }, [
                    createVNode("span", { class: "text-sm font-medium text-gray-900" }, toDisplayString(unref(t)("sales.total")), 1),
                    createVNode("span", { class: "text-lg font-bold text-primary-600" }, toDisplayString(formatCurrency(unref(total))), 1)
                  ])
                ]),
                createVNode("div", { class: "border rounded-lg overflow-hidden" }, [
                  createVNode("div", { class: "grid grid-cols-2" }, [
                    createVNode("button", {
                      type: "button",
                      class: [
                        "py-4 px-4 text-center transition-colors font-medium",
                        unref(paymentType) === "immediate" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      ],
                      onClick: ($event) => setPaymentType("immediate")
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:banknote",
                        class: "h-5 w-5 mx-auto mb-1"
                      }),
                      createVNode("div", { class: "text-sm" }, toDisplayString(unref(t)("sales.immediate_payment")), 1),
                      createVNode("div", { class: "text-xs opacity-75" }, toDisplayString(unref(t)("sales.immediate_payment_desc")), 1)
                    ], 10, ["onClick"]),
                    createVNode("button", {
                      type: "button",
                      class: [
                        "py-4 px-4 text-center transition-colors font-medium border-l",
                        unref(paymentType) === "credit" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      ],
                      onClick: ($event) => setPaymentType("credit")
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:clock",
                        class: "h-5 w-5 mx-auto mb-1"
                      }),
                      createVNode("div", { class: "text-sm" }, toDisplayString(unref(t)("sales.credit_sale")), 1),
                      createVNode("div", { class: "text-xs opacity-75" }, toDisplayString(unref(t)("sales.credit_sale_desc")), 1)
                    ], 10, ["onClick"])
                  ])
                ]),
                unref(paymentType) === "immediate" ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "bg-green-50 border border-green-200 rounded-lg p-4"
                }, [
                  createVNode("div", { class: "flex items-center gap-2 text-green-700 mb-2" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:check-circle",
                      class: "h-5 w-5"
                    }),
                    createVNode("span", { class: "font-medium" }, toDisplayString(unref(t)("sales.full_payment_received")), 1)
                  ]),
                  createVNode("p", { class: "text-sm text-green-600" }, [
                    createTextVNode(toDisplayString(unref(t)("sales.amount")) + ": ", 1),
                    createVNode("strong", null, toDisplayString(formatCurrency(unref(total))), 1)
                  ]),
                  createVNode("div", { class: "mt-3" }, [
                    createVNode("label", { class: "block text-sm text-green-700 mb-1" }, toDisplayString(unref(t)("sales.payment_method")), 1),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => isRef(paymentMethod) ? paymentMethod.value = $event : null,
                      class: "w-full border border-green-300 rounded-lg px-3 py-2 text-sm bg-white"
                    }, [
                      (openBlock(), createBlock(Fragment, null, renderList(paymentMethods, (method) => {
                        return createVNode("option", {
                          key: method.value,
                          value: method.value
                        }, toDisplayString(method.label), 9, ["value"]);
                      }), 64))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(paymentMethod)]
                    ])
                  ]),
                  createVNode("div", { class: "mt-3" }, [
                    createVNode("label", { class: "block text-sm text-green-700 mb-1" }, toDisplayString(unref(t)("sales.customer")) + " (" + toDisplayString(unref(t)("sales.optional")) + ") ", 1),
                    createVNode("div", { class: "customer-search-container relative" }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => isRef(customerSearchQuery) ? customerSearchQuery.value = $event : null,
                        type: "text",
                        placeholder: unref(t)("sales.search_customer"),
                        class: "w-full border border-green-300 rounded-lg px-3 py-2 text-sm bg-white",
                        onFocus: ($event) => isCustomerDropdownOpen.value = true,
                        onInput: ($event) => isCustomerDropdownOpen.value = true
                      }, null, 40, ["onUpdate:modelValue", "placeholder", "onFocus", "onInput"]), [
                        [vModelText, unref(customerSearchQuery)]
                      ]),
                      unref(isCustomerDropdownOpen) && unref(filteredCustomers).length > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(filteredCustomers), (customer) => {
                          return openBlock(), createBlock("button", {
                            key: customer.id,
                            type: "button",
                            class: "w-full px-3 py-2 text-left text-sm hover:bg-gray-100 flex justify-between items-center",
                            onClick: ($event) => selectCustomer(customer)
                          }, [
                            createVNode("span", null, toDisplayString(customer.name), 1),
                            createVNode("span", { class: "text-gray-400 text-xs" }, toDisplayString(customer.phone || ""), 1)
                          ], 8, ["onClick"]);
                        }), 128))
                      ])) : createCommentVNode("", true)
                    ]),
                    unref(selectedCustomer) ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-2 flex items-center gap-2 text-sm text-green-600"
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:user-check",
                        class: "h-4 w-4"
                      }),
                      createTextVNode(" " + toDisplayString(unref(selectedCustomer).name) + " ", 1),
                      createVNode("button", {
                        type: "button",
                        class: "text-red-500 hover:text-red-600",
                        onClick: clearCustomerSelection
                      }, [
                        createVNode(_component_Icon, {
                          name: "lucide:x",
                          class: "h-4 w-4"
                        })
                      ])
                    ])) : createCommentVNode("", true)
                  ])
                ])) : createCommentVNode("", true),
                unref(paymentType) === "credit" ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "space-y-4"
                }, [
                  createVNode("div", { class: "bg-orange-50 border border-orange-200 rounded-lg p-4" }, [
                    createVNode("div", { class: "flex items-center gap-2 text-orange-700 mb-3" }, [
                      createVNode(_component_Icon, {
                        name: "lucide:user",
                        class: "h-5 w-5"
                      }),
                      createVNode("span", { class: "font-medium" }, toDisplayString(unref(t)("sales.select_customer_required")), 1)
                    ]),
                    createVNode("div", { class: "customer-search-container relative" }, [
                      createVNode("div", { class: "flex gap-2" }, [
                        createVNode("div", { class: "flex-1 relative" }, [
                          createVNode(_component_Icon, {
                            name: "lucide:search",
                            class: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                          }),
                          withDirectives(createVNode("input", {
                            "onUpdate:modelValue": ($event) => isRef(customerSearchQuery) ? customerSearchQuery.value = $event : null,
                            type: "text",
                            placeholder: unref(t)("sales.search_customer_name_phone"),
                            class: "w-full border border-orange-300 rounded-lg pl-9 pr-3 py-2 text-sm bg-white",
                            onFocus: ($event) => isCustomerDropdownOpen.value = true,
                            onInput: ($event) => isCustomerDropdownOpen.value = true
                          }, null, 40, ["onUpdate:modelValue", "placeholder", "onFocus", "onInput"]), [
                            [vModelText, unref(customerSearchQuery)]
                          ])
                        ]),
                        createVNode("button", {
                          type: "button",
                          class: "px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600",
                          onClick: ($event) => showNewCustomerForm.value = !unref(showNewCustomerForm)
                        }, [
                          createVNode(_component_Icon, {
                            name: "lucide:user-plus",
                            class: "h-4 w-4"
                          })
                        ], 8, ["onClick"])
                      ]),
                      unref(isCustomerDropdownOpen) && unref(filteredCustomers).length > 0 && !unref(selectedCustomerId) ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(filteredCustomers), (customer) => {
                          return openBlock(), createBlock("button", {
                            key: customer.id,
                            type: "button",
                            class: "w-full px-3 py-2 text-left text-sm hover:bg-orange-50 flex justify-between items-center border-b last:border-b-0",
                            onClick: ($event) => selectCustomer(customer)
                          }, [
                            createVNode("div", null, [
                              createVNode("div", { class: "font-medium" }, toDisplayString(customer.name), 1),
                              createVNode("div", { class: "text-xs text-gray-500" }, toDisplayString(customer.phone || customer.email || ""), 1)
                            ]),
                            customer.currentBalance > 0 ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "text-xs text-orange-600"
                            }, toDisplayString(unref(t)("credit.balance")) + ": " + toDisplayString(formatCurrency(customer.currentBalance)), 1)) : createCommentVNode("", true)
                          ], 8, ["onClick"]);
                        }), 128))
                      ])) : createCommentVNode("", true)
                    ]),
                    unref(selectedCustomer) ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-3 bg-white rounded-lg p-3 border border-orange-200"
                    }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", { class: "flex items-center gap-2" }, [
                          createVNode(_component_Icon, {
                            name: "lucide:user-check",
                            class: "h-5 w-5 text-green-500"
                          }),
                          createVNode("div", null, [
                            createVNode("div", { class: "font-medium text-gray-900" }, toDisplayString(unref(selectedCustomer).name), 1),
                            createVNode("div", { class: "text-xs text-gray-500" }, toDisplayString(unref(selectedCustomer).phone || unref(selectedCustomer).email || ""), 1)
                          ])
                        ]),
                        createVNode("button", {
                          type: "button",
                          class: "text-gray-400 hover:text-red-500",
                          onClick: clearCustomerSelection
                        }, [
                          createVNode(_component_Icon, {
                            name: "lucide:x",
                            class: "h-5 w-5"
                          })
                        ])
                      ]),
                      unref(selectedCustomer).currentBalance > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "mt-2 text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded"
                      }, [
                        createVNode(_component_Icon, {
                          name: "lucide:alert-circle",
                          class: "inline h-3 w-3 mr-1"
                        }),
                        createTextVNode(" " + toDisplayString(unref(t)("sales.existing_balance")) + ": " + toDisplayString(formatCurrency(unref(selectedCustomer).currentBalance)), 1)
                      ])) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true),
                    unref(showNewCustomerForm) ? (openBlock(), createBlock("div", {
                      key: 1,
                      class: "mt-3 bg-white rounded-lg p-3 border border-orange-200 space-y-2"
                    }, [
                      createVNode("div", { class: "text-sm font-medium text-gray-700 mb-2" }, toDisplayString(unref(t)("sales.add_new_customer")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => isRef(newCustomerName) ? newCustomerName.value = $event : null,
                        type: "text",
                        placeholder: unref(t)("credit.customer_name") + " *",
                        class: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                      }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                        [vModelText, unref(newCustomerName)]
                      ]),
                      createVNode("div", { class: "flex gap-2" }, [
                        withDirectives(createVNode("input", {
                          "onUpdate:modelValue": ($event) => isRef(newCustomerPhone) ? newCustomerPhone.value = $event : null,
                          type: "text",
                          placeholder: unref(t)("credit.phone"),
                          class: "flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                          [vModelText, unref(newCustomerPhone)]
                        ]),
                        createVNode("button", {
                          type: "button",
                          class: "px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600",
                          onClick: createQuickCustomer
                        }, toDisplayString(unref(t)("common.add")), 1)
                      ])
                    ])) : createCommentVNode("", true),
                    !unref(selectedCustomerId) ? (openBlock(), createBlock("div", {
                      key: 2,
                      class: "mt-2 text-xs text-red-500"
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:alert-triangle",
                        class: "inline h-3 w-3 mr-1"
                      }),
                      createTextVNode(" " + toDisplayString(unref(t)("sales.credit_requires_customer")), 1)
                    ])) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "bg-white border rounded-lg p-4" }, [
                    createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                      createVNode("span", { class: "font-medium text-gray-700" }, toDisplayString(unref(t)("sales.final_amount")), 1),
                      !unref(isEditingFinalAmount) ? (openBlock(), createBlock("button", {
                        key: 0,
                        type: "button",
                        class: "text-sm text-blue-600 hover:text-blue-700",
                        onClick: enableFinalAmountEdit
                      }, [
                        createVNode(_component_Icon, {
                          name: "lucide:edit-2",
                          class: "inline h-3 w-3 mr-1"
                        }),
                        createTextVNode(" " + toDisplayString(unref(t)("sales.edit_for_discount")), 1)
                      ])) : createCommentVNode("", true)
                    ]),
                    unref(isEditingFinalAmount) ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "space-y-2"
                    }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => isRef(editableFinalAmount) ? editableFinalAmount.value = $event : null,
                        type: "number",
                        step: "0.01",
                        min: "0",
                        max: unref(total),
                        class: "w-full border border-gray-300 rounded-lg px-3 py-2 text-lg font-bold text-center"
                      }, null, 8, ["onUpdate:modelValue", "max"]), [
                        [
                          vModelText,
                          unref(editableFinalAmount),
                          void 0,
                          { number: true }
                        ]
                      ]),
                      unref(editableFinalAmount) < unref(total) ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-xs text-green-600 text-center"
                      }, toDisplayString(unref(t)("sales.discount_applied")) + ": " + toDisplayString(formatCurrency(unref(total) - unref(editableFinalAmount))), 1)) : createCommentVNode("", true)
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "text-2xl font-bold text-center text-gray-900"
                    }, toDisplayString(formatCurrency(unref(total))), 1))
                  ]),
                  createVNode("div", { class: "bg-white border rounded-lg p-4" }, [
                    createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                      createVNode("span", { class: "font-medium text-gray-700" }, toDisplayString(unref(t)("sales.advance_payment")), 1),
                      createVNode("span", { class: "text-xs text-gray-500" }, toDisplayString(unref(t)("sales.optional")), 1)
                    ]),
                    createVNode("div", { class: "flex gap-2" }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => isRef(paidAmount) ? paidAmount.value = $event : null,
                        type: "number",
                        step: "0.01",
                        min: "0",
                        max: unref(finalAmount),
                        placeholder: unref(t)("sales.enter_amount"),
                        class: "flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                      }, null, 8, ["onUpdate:modelValue", "max", "placeholder"]), [
                        [
                          vModelText,
                          unref(paidAmount),
                          void 0,
                          { number: true }
                        ]
                      ]),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => isRef(paymentMethod) ? paymentMethod.value = $event : null,
                        class: "border border-gray-300 rounded-lg px-3 py-2 text-sm"
                      }, [
                        (openBlock(), createBlock(Fragment, null, renderList(paymentMethods, (method) => {
                          return createVNode("option", {
                            key: method.value,
                            value: method.value
                          }, toDisplayString(method.label), 9, ["value"]);
                        }), 64))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(paymentMethod)]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "bg-red-50 border border-red-200 rounded-lg p-4" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("div", null, [
                        createVNode("span", { class: "text-sm text-red-700 font-medium" }, toDisplayString(unref(t)("sales.outstanding_balance")), 1),
                        createVNode("p", { class: "text-xs text-red-600" }, toDisplayString(unref(t)("sales.to_be_paid_later")), 1)
                      ]),
                      createVNode("span", { class: "text-xl font-bold text-red-600" }, toDisplayString(formatCurrency(unref(outstandingBalance))), 1)
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, toDisplayString(unref(t)("sales.due_date")) + " (" + toDisplayString(unref(t)("sales.optional")) + ") ", 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => isRef(dueDate) ? dueDate.value = $event : null,
                      type: "date",
                      class: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(dueDate)]
                    ])
                  ])
                ])) : createCommentVNode("", true),
                unref(paymentType) === "immediate" && !unref(selectedCustomerId) ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: "border-t pt-4"
                }, [
                  createVNode("h4", { class: "text-sm font-medium text-gray-700 mb-3" }, toDisplayString(unref(t)("sales.client_info")) + " (" + toDisplayString(unref(t)("sales.optional")) + ") ", 1),
                  createVNode("div", { class: "space-y-3" }, [
                    createVNode("div", null, [
                      createVNode("label", { class: "block text-sm text-gray-600 mb-1" }, toDisplayString(unref(t)("sales.client_name")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => isRef(clientName) ? clientName.value = $event : null,
                        type: "text",
                        placeholder: unref(t)("sales.client_name_placeholder"),
                        class: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                        [vModelText, unref(clientName)]
                      ])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", { class: "block text-sm text-gray-600 mb-1" }, toDisplayString(unref(t)("sales.client_details")), 1),
                      withDirectives(createVNode("textarea", {
                        "onUpdate:modelValue": ($event) => isRef(clientInfo) ? clientInfo.value = $event : null,
                        rows: "2",
                        placeholder: unref(t)("sales.client_details_placeholder"),
                        class: "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                        [vModelText, unref(clientInfo)]
                      ])
                    ])
                  ])
                ])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        show: unref(showClearConfirm),
        title: unref(t)("sales.clear_draft"),
        onClose: ($event) => showClearConfirm.value = false
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-gray-600 mb-6"${_scopeId}>${ssrInterpolate(unref(t)("sales.clear_confirm"))}</p><div class="flex justify-end gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "outline",
              onClick: ($event) => showClearConfirm.value = false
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
              variant: "danger",
              onClick: handleClearDraft
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("sales.clear_draft"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("sales.clear_draft")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("p", { class: "text-gray-600 mb-6" }, toDisplayString(unref(t)("sales.clear_confirm")), 1),
              createVNode("div", { class: "flex justify-end gap-3" }, [
                createVNode(_component_UiButton, {
                  variant: "outline",
                  onClick: ($event) => showClearConfirm.value = false
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("app.cancel")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_UiButton, {
                  variant: "danger",
                  onClick: handleClearDraft
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("sales.clear_draft")), 1)
                  ]),
                  _: 1
                })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/sales/draft.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=draft-BoPBrtdA.mjs.map

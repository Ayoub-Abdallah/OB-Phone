import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './Modal-BZU919_X.mjs';
import { _ as __nuxt_component_3 } from './Input-Bp6KAjVT.mjs';
import { defineComponent, withAsyncContext, ref, reactive, computed, mergeProps, unref, isRef, withCtx, createBlock, createCommentVNode, openBlock, createVNode, toDisplayString, createTextVNode, withDirectives, Fragment, renderList, vModelSelect, vModelText, withModifiers, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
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
    const { t, locale } = useI18n();
    const toast = useToast();
    const { data: creditData, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/finance/credit-summary", "$nA01yqy0gJ")), __temp = await __temp, __restore(), __temp);
    const { data: customers } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/customers", "$iwjYJ0QO3h")), __temp = await __temp, __restore(), __temp);
    const isPaymentModalOpen = ref(false);
    const selectedSale = ref(null);
    const paymentForm = reactive({
      amount: 0,
      paymentMethod: "cash",
      reference: "",
      notes: ""
    });
    const isSubmitting = ref(false);
    const isCustomerModalOpen = ref(false);
    const editingCustomer = ref(null);
    const customerForm = reactive({
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      notes: "",
      creditLimit: 0
    });
    const { data: settings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", "$br8SfbMkmO")), __temp = await __temp, __restore(), __temp);
    const currency = computed(() => settings.value?.currency || "EUR");
    function formatCurrency(amount) {
      return new Intl.NumberFormat(locale.value, {
        style: "currency",
        currency: currency.value
      }).format(amount);
    }
    function formatDate(date) {
      if (!date) return "—";
      return new Intl.DateTimeFormat(locale.value, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }).format(new Date(date));
    }
    async function recordPayment() {
      if (!selectedSale.value) return;
      const outstanding = (selectedSale.value.totalAmount || 0) - (selectedSale.value.paidAmount || 0);
      if (paymentForm.amount <= 0) {
        toast.warning("Please enter a valid payment amount");
        return;
      }
      if (paymentForm.amount > outstanding + 0.01) {
        toast.warning(`Payment cannot exceed outstanding amount of ${formatCurrency(outstanding)}`);
        return;
      }
      isSubmitting.value = true;
      try {
        await $fetch("/api/payments", {
          method: "POST",
          body: {
            saleId: selectedSale.value.id,
            amount: paymentForm.amount,
            paymentMethod: paymentForm.paymentMethod,
            reference: paymentForm.reference,
            notes: paymentForm.notes
          }
        });
        toast.success("Payment recorded successfully");
        isPaymentModalOpen.value = false;
        refresh();
      } catch (error) {
        console.error("Failed to record payment:", error);
        toast.error(error.data?.message || "Failed to record payment");
      } finally {
        isSubmitting.value = false;
      }
    }
    async function saveCustomer() {
      if (!customerForm.name.trim()) {
        toast.warning("Please enter a customer name");
        return;
      }
      isSubmitting.value = true;
      try {
        if (editingCustomer.value) {
          await $fetch(`/api/customers/${editingCustomer.value.id}`, {
            method: "PUT",
            body: customerForm
          });
          toast.success("Customer updated successfully");
        } else {
          await $fetch("/api/customers", {
            method: "POST",
            body: customerForm
          });
          toast.success("Customer added successfully");
        }
        isCustomerModalOpen.value = false;
        refresh();
      } catch (error) {
        console.error("Failed to save customer:", error);
        toast.error("Failed to save customer");
      } finally {
        isSubmitting.value = false;
      }
    }
    const paymentMethodOptions = [
      { value: "cash", label: "Cash" },
      { value: "card", label: "Card" },
      { value: "bank_transfer", label: "Bank Transfer" },
      { value: "mobile", label: "Mobile Payment" },
      { value: "check", label: "Check" },
      { value: "other", label: "Other" }
    ];
    const activeTab = ref("overview");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiModal = __nuxt_component_2;
      const _component_UiInput = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><div class="flex items-center justify-between"><div><h1 class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(t)("credit.title"))}</h1><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("credit.description"))}</p></div><button class="btn-primary">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:user-plus",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("credit.add_customer"))}</button></div><div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><div class="card p-4"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:wallet",
        class: "h-5 w-5 text-orange-600"
      }, null, _parent));
      _push(`</div><div><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("credit.total_receivables"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(formatCurrency(unref(creditData)?.summary?.totalReceivables || 0))}</p></div></div></div><div class="card p-4"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:clock",
        class: "h-5 w-5 text-yellow-600"
      }, null, _parent));
      _push(`</div><div><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("credit.partially_paid"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(formatCurrency(unref(creditData)?.summary?.totalPartiallyPaid || 0))}</p><p class="text-xs text-gray-400">${ssrInterpolate(unref(creditData)?.summary?.partialSalesCount || 0)} ${ssrInterpolate(unref(t)("credit.sales"))}</p></div></div></div><div class="card p-4"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:alert-circle",
        class: "h-5 w-5 text-red-600"
      }, null, _parent));
      _push(`</div><div><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("credit.unpaid"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(formatCurrency(unref(creditData)?.summary?.totalUnpaid || 0))}</p><p class="text-xs text-gray-400">${ssrInterpolate(unref(creditData)?.summary?.unpaidSalesCount || 0)} ${ssrInterpolate(unref(t)("credit.sales"))}</p></div></div></div><div class="card p-4"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:users",
        class: "h-5 w-5 text-purple-600"
      }, null, _parent));
      _push(`</div><div><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("credit.customers_with_debt"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(creditData)?.summary?.customersWithDebt || 0)}</p></div></div></div></div>`);
      if ((unref(creditData)?.summary?.overdueSalesCount || 0) > 0) {
        _push(`<div class="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-3">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:alert-triangle",
          class: "h-5 w-5 text-red-600"
        }, null, _parent));
        _push(`<div class="flex-1"><p class="text-sm font-medium text-red-800">${ssrInterpolate(unref(creditData)?.summary?.overdueSalesCount)} ${ssrInterpolate(unref(t)("credit.overdue_sales"))}</p><p class="text-xs text-red-600">${ssrInterpolate(unref(t)("credit.overdue_amount"))}: ${ssrInterpolate(formatCurrency(unref(creditData)?.summary?.overdueAmount || 0))}</p></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="border-b border-gray-200"><nav class="flex gap-4"><button class="${ssrRenderClass([
        "pb-2 text-sm font-medium border-b-2 transition-colors",
        unref(activeTab) === "overview" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
      ])}">${ssrInterpolate(unref(t)("credit.by_customer"))}</button><button class="${ssrRenderClass([
        "pb-2 text-sm font-medium border-b-2 transition-colors",
        unref(activeTab) === "customers" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
      ])}">${ssrInterpolate(unref(t)("credit.all_customers"))}</button><button class="${ssrRenderClass([
        "pb-2 text-sm font-medium border-b-2 transition-colors",
        unref(activeTab) === "overdue" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
      ])}">${ssrInterpolate(unref(t)("credit.overdue"))} `);
      if ((unref(creditData)?.summary?.overdueSalesCount || 0) > 0) {
        _push(`<span class="ml-1 rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-600">${ssrInterpolate(unref(creditData)?.summary?.overdueSalesCount)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button></nav></div>`);
      if (unref(activeTab) === "overview") {
        _push(`<div class="space-y-3">`);
        if (unref(pending)) {
          _push(`<div class="flex justify-center py-8">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:loader-2",
            class: "h-6 w-6 animate-spin text-gray-400"
          }, null, _parent));
          _push(`</div>`);
        } else if (!unref(creditData)?.groupedByCustomer?.length) {
          _push(`<div class="card p-8 text-center">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:check-circle",
            class: "mx-auto h-12 w-12 text-green-300"
          }, null, _parent));
          _push(`<p class="mt-2 text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("credit.no_outstanding"))}</p><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("credit.all_paid"))}</p></div>`);
        } else {
          _push(`<!--[-->`);
          ssrRenderList(unref(creditData)?.groupedByCustomer, (group) => {
            _push(`<div class="card overflow-hidden"><div class="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-4 py-3"><div class="flex items-center gap-3"><div class="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:user",
              class: "h-4 w-4 text-gray-600"
            }, null, _parent));
            _push(`</div><div><p class="text-sm font-medium text-gray-900">${ssrInterpolate(group.customerName)}</p><p class="text-xs text-gray-500">${ssrInterpolate(group.sales.length)} ${ssrInterpolate(unref(t)("credit.unpaid_sales"))}</p></div></div><div class="text-right"><p class="text-sm font-semibold text-orange-600">${ssrInterpolate(formatCurrency(group.totalOutstanding))}</p><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("credit.outstanding"))}</p></div></div><div class="divide-y divide-gray-100"><!--[-->`);
            ssrRenderList(group.sales, (sale) => {
              _push(`<div class="flex items-center justify-between px-4 py-3 hover:bg-gray-50"><div><p class="text-sm text-gray-900">${ssrInterpolate(sale.invoiceNumber || sale.id.substring(0, 8))}</p><p class="text-xs text-gray-500">${ssrInterpolate(formatDate(sale.createdAt))}</p></div><div class="flex items-center gap-4"><div class="text-right"><p class="text-xs text-gray-500">${ssrInterpolate(formatCurrency(sale.paidAmount || 0))} / ${ssrInterpolate(formatCurrency(sale.totalAmount))}</p><span class="${ssrRenderClass([
                "text-xs font-medium",
                sale.paymentStatus === "partial" ? "text-yellow-600" : "text-red-600"
              ])}">${ssrInterpolate(formatCurrency((sale.totalAmount || 0) - (sale.paidAmount || 0)))} ${ssrInterpolate(unref(t)("credit.remaining"))}</span></div><button class="btn-primary text-xs px-3 py-1.5">`);
              _push(ssrRenderComponent(_component_Icon, {
                name: "lucide:credit-card",
                class: "h-3 w-3"
              }, null, _parent));
              _push(` ${ssrInterpolate(unref(t)("credit.record_payment"))}</button></div></div>`);
            });
            _push(`<!--]--></div></div>`);
          });
          _push(`<!--]-->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(activeTab) === "customers") {
        _push(`<div class="card overflow-hidden"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("credit.customer"))}</th><th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("credit.contact"))}</th><th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("credit.balance"))}</th><th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("credit.credit_limit"))}</th><th class="px-4 py-3 w-24"></th></tr></thead><tbody class="divide-y divide-gray-100 bg-white"><!--[-->`);
        ssrRenderList(unref(creditData)?.customersWithBalance, (customer) => {
          _push(`<tr class="hover:bg-gray-50"><td class="px-4 py-3"><p class="text-sm font-medium text-gray-900">${ssrInterpolate(customer.name)}</p>`);
          if (customer.city) {
            _push(`<p class="text-xs text-gray-500">${ssrInterpolate(customer.city)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td><td class="px-4 py-3">`);
          if (customer.phone) {
            _push(`<p class="text-xs text-gray-600">${ssrInterpolate(customer.phone)}</p>`);
          } else {
            _push(`<!---->`);
          }
          if (customer.email) {
            _push(`<p class="text-xs text-gray-500">${ssrInterpolate(customer.email)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td><td class="px-4 py-3 text-right"><span class="text-sm font-medium text-orange-600">${ssrInterpolate(formatCurrency(customer.currentBalance || 0))}</span></td><td class="px-4 py-3 text-right text-sm text-gray-500">${ssrInterpolate(customer.creditLimit ? formatCurrency(customer.creditLimit) : "—")}</td><td class="px-4 py-3"><button class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:pencil",
            class: "h-3.5 w-3.5"
          }, null, _parent));
          _push(`</button></td></tr>`);
        });
        _push(`<!--]-->`);
        if (!unref(creditData)?.customersWithBalance?.length) {
          _push(`<tr><td colspan="5" class="px-4 py-8 text-center text-sm text-gray-500">${ssrInterpolate(unref(t)("credit.no_customers_with_balance"))}</td></tr>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</tbody></table></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(activeTab) === "overdue") {
        _push(`<div class="card overflow-hidden"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("credit.invoice"))}</th><th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("credit.customer"))}</th><th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("credit.outstanding"))}</th><th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("credit.due_date"))}</th><th class="px-4 py-3 w-32"></th></tr></thead><tbody class="divide-y divide-gray-100 bg-white"><!--[-->`);
        ssrRenderList(unref(creditData)?.overdueSales, (sale) => {
          _push(`<tr class="hover:bg-gray-50"><td class="px-4 py-3"><p class="text-sm font-medium text-gray-900">${ssrInterpolate(sale.invoiceNumber || sale.id.substring(0, 8))}</p><p class="text-xs text-gray-500">${ssrInterpolate(formatDate(sale.createdAt))}</p></td><td class="px-4 py-3 text-sm text-gray-600">${ssrInterpolate(sale.customerName)}</td><td class="px-4 py-3 text-right"><span class="text-sm font-medium text-red-600">${ssrInterpolate(formatCurrency(sale.outstanding))}</span></td><td class="px-4 py-3"><span class="text-sm text-red-600">${ssrInterpolate(formatDate(sale.dueDate))}</span></td><td class="px-4 py-3"><button class="btn-primary text-xs px-3 py-1.5">${ssrInterpolate(unref(t)("credit.collect"))}</button></td></tr>`);
        });
        _push(`<!--]-->`);
        if (!unref(creditData)?.overdueSales?.length) {
          _push(`<tr><td colspan="5" class="px-4 py-8 text-center">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:check-circle",
            class: "mx-auto h-8 w-8 text-green-300"
          }, null, _parent));
          _push(`<p class="mt-2 text-sm text-gray-500">${ssrInterpolate(unref(t)("credit.no_overdue"))}</p></td></tr>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</tbody></table></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isPaymentModalOpen),
        "onUpdate:open": ($event) => isRef(isPaymentModalOpen) ? isPaymentModalOpen.value = $event : null,
        title: unref(t)("credit.record_payment"),
        size: "md"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(t)("common.cancel"))}</button><button type="button" class="btn-primary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>`);
            if (unref(isSubmitting)) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:loader-2",
                class: "h-3.5 w-3.5 animate-spin"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(` ${ssrInterpolate(unref(t)("credit.confirm_payment"))}</button>`);
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn-secondary",
                disabled: unref(isSubmitting),
                onClick: ($event) => isPaymentModalOpen.value = false
              }, toDisplayString(unref(t)("common.cancel")), 9, ["disabled", "onClick"]),
              createVNode("button", {
                type: "button",
                class: "btn-primary",
                disabled: unref(isSubmitting),
                onClick: recordPayment
              }, [
                unref(isSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                  key: 0,
                  name: "lucide:loader-2",
                  class: "h-3.5 w-3.5 animate-spin"
                })) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(unref(t)("credit.confirm_payment")), 1)
              ], 8, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(selectedSale)) {
              _push2(`<div class="space-y-4"${_scopeId}><div class="rounded-lg bg-gray-50 p-3"${_scopeId}><div class="flex justify-between text-sm"${_scopeId}><span class="text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("credit.invoice"))}:</span><span class="font-medium"${_scopeId}>${ssrInterpolate(unref(selectedSale).invoiceNumber || unref(selectedSale).id?.substring(0, 8))}</span></div><div class="flex justify-between text-sm mt-1"${_scopeId}><span class="text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("credit.total"))}:</span><span class="font-medium"${_scopeId}>${ssrInterpolate(formatCurrency(unref(selectedSale).totalAmount || 0))}</span></div><div class="flex justify-between text-sm mt-1"${_scopeId}><span class="text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("credit.already_paid"))}:</span><span class="text-green-600"${_scopeId}>${ssrInterpolate(formatCurrency(unref(selectedSale).paidAmount || 0))}</span></div><div class="flex justify-between text-sm mt-1 pt-1 border-t border-gray-200"${_scopeId}><span class="text-gray-700 font-medium"${_scopeId}>${ssrInterpolate(unref(t)("credit.remaining"))}:</span><span class="font-semibold text-orange-600"${_scopeId}>${ssrInterpolate(formatCurrency((unref(selectedSale).totalAmount || 0) - (unref(selectedSale).paidAmount || 0)))}</span></div></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.payment_amount"))} <span class="text-red-500"${_scopeId}>*</span></label>`);
              _push2(ssrRenderComponent(_component_UiInput, {
                modelValue: unref(paymentForm).amount,
                "onUpdate:modelValue": ($event) => unref(paymentForm).amount = $event,
                modelModifiers: { number: true },
                type: "number",
                step: "0.01",
                min: "0",
                max: (unref(selectedSale).totalAmount || 0) - (unref(selectedSale).paidAmount || 0)
              }, null, _parent2, _scopeId));
              _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.payment_method"))}</label><select class="input"${_scopeId}><!--[-->`);
              ssrRenderList(paymentMethodOptions, (method) => {
                _push2(`<option${ssrRenderAttr("value", method.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(paymentForm).paymentMethod) ? ssrLooseContain(unref(paymentForm).paymentMethod, method.value) : ssrLooseEqual(unref(paymentForm).paymentMethod, method.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(method.label)}</option>`);
              });
              _push2(`<!--]--></select></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.reference"))}</label>`);
              _push2(ssrRenderComponent(_component_UiInput, {
                modelValue: unref(paymentForm).reference,
                "onUpdate:modelValue": ($event) => unref(paymentForm).reference = $event,
                placeholder: unref(t)("credit.reference_placeholder")
              }, null, _parent2, _scopeId));
              _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.notes"))}</label><textarea class="input min-h-[60px] resize-none"${ssrRenderAttr("placeholder", unref(t)("credit.notes_placeholder"))}${_scopeId}>${ssrInterpolate(unref(paymentForm).notes)}</textarea></div></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              unref(selectedSale) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "space-y-4"
              }, [
                createVNode("div", { class: "rounded-lg bg-gray-50 p-3" }, [
                  createVNode("div", { class: "flex justify-between text-sm" }, [
                    createVNode("span", { class: "text-gray-500" }, toDisplayString(unref(t)("credit.invoice")) + ":", 1),
                    createVNode("span", { class: "font-medium" }, toDisplayString(unref(selectedSale).invoiceNumber || unref(selectedSale).id?.substring(0, 8)), 1)
                  ]),
                  createVNode("div", { class: "flex justify-between text-sm mt-1" }, [
                    createVNode("span", { class: "text-gray-500" }, toDisplayString(unref(t)("credit.total")) + ":", 1),
                    createVNode("span", { class: "font-medium" }, toDisplayString(formatCurrency(unref(selectedSale).totalAmount || 0)), 1)
                  ]),
                  createVNode("div", { class: "flex justify-between text-sm mt-1" }, [
                    createVNode("span", { class: "text-gray-500" }, toDisplayString(unref(t)("credit.already_paid")) + ":", 1),
                    createVNode("span", { class: "text-green-600" }, toDisplayString(formatCurrency(unref(selectedSale).paidAmount || 0)), 1)
                  ]),
                  createVNode("div", { class: "flex justify-between text-sm mt-1 pt-1 border-t border-gray-200" }, [
                    createVNode("span", { class: "text-gray-700 font-medium" }, toDisplayString(unref(t)("credit.remaining")) + ":", 1),
                    createVNode("span", { class: "font-semibold text-orange-600" }, toDisplayString(formatCurrency((unref(selectedSale).totalAmount || 0) - (unref(selectedSale).paidAmount || 0))), 1)
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("credit.payment_amount")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(paymentForm).amount,
                    "onUpdate:modelValue": ($event) => unref(paymentForm).amount = $event,
                    modelModifiers: { number: true },
                    type: "number",
                    step: "0.01",
                    min: "0",
                    max: (unref(selectedSale).totalAmount || 0) - (unref(selectedSale).paidAmount || 0)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "max"])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("credit.payment_method")), 1),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(paymentForm).paymentMethod = $event,
                    class: "input"
                  }, [
                    (openBlock(), createBlock(Fragment, null, renderList(paymentMethodOptions, (method) => {
                      return createVNode("option", {
                        key: method.value,
                        value: method.value
                      }, toDisplayString(method.label), 9, ["value"]);
                    }), 64))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(paymentForm).paymentMethod]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("credit.reference")), 1),
                  createVNode(_component_UiInput, {
                    modelValue: unref(paymentForm).reference,
                    "onUpdate:modelValue": ($event) => unref(paymentForm).reference = $event,
                    placeholder: unref(t)("credit.reference_placeholder")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("credit.notes")), 1),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(paymentForm).notes = $event,
                    class: "input min-h-[60px] resize-none",
                    placeholder: unref(t)("credit.notes_placeholder")
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(paymentForm).notes]
                  ])
                ])
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isCustomerModalOpen),
        "onUpdate:open": ($event) => isRef(isCustomerModalOpen) ? isCustomerModalOpen.value = $event : null,
        title: unref(editingCustomer) ? unref(t)("credit.edit_customer") : unref(t)("credit.add_customer"),
        size: "md"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(t)("common.cancel"))}</button><button type="submit" form="customer-form" class="btn-primary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>`);
            if (unref(isSubmitting)) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:loader-2",
                class: "h-3.5 w-3.5 animate-spin"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(` ${ssrInterpolate(unref(editingCustomer) ? unref(t)("common.update") : unref(t)("common.add"))}</button>`);
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn-secondary",
                disabled: unref(isSubmitting),
                onClick: ($event) => isCustomerModalOpen.value = false
              }, toDisplayString(unref(t)("common.cancel")), 9, ["disabled", "onClick"]),
              createVNode("button", {
                type: "submit",
                form: "customer-form",
                class: "btn-primary",
                disabled: unref(isSubmitting)
              }, [
                unref(isSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                  key: 0,
                  name: "lucide:loader-2",
                  class: "h-3.5 w-3.5 animate-spin"
                })) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(unref(editingCustomer) ? unref(t)("common.update") : unref(t)("common.add")), 1)
              ], 8, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form id="customer-form" class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("common.name"))} <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(customerForm).name,
              "onUpdate:modelValue": ($event) => unref(customerForm).name = $event,
              placeholder: unref(t)("credit.customer_name"),
              autofocus: ""
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="grid gap-3 sm:grid-cols-2"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.phone"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(customerForm).phone,
              "onUpdate:modelValue": ($event) => unref(customerForm).phone = $event,
              placeholder: "+213 5XX XXX XXX"
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.email"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(customerForm).email,
              "onUpdate:modelValue": ($event) => unref(customerForm).email = $event,
              type: "email",
              placeholder: "email@example.com"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.address"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(customerForm).address,
              "onUpdate:modelValue": ($event) => unref(customerForm).address = $event,
              placeholder: unref(t)("credit.address_placeholder")
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="grid gap-3 sm:grid-cols-2"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.city"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(customerForm).city,
              "onUpdate:modelValue": ($event) => unref(customerForm).city = $event,
              placeholder: unref(t)("credit.city")
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.credit_limit"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(customerForm).creditLimit,
              "onUpdate:modelValue": ($event) => unref(customerForm).creditLimit = $event,
              modelModifiers: { number: true },
              type: "number",
              min: "0",
              step: "100",
              placeholder: "0 = No limit"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("credit.notes"))}</label><textarea class="input min-h-[60px] resize-none"${ssrRenderAttr("placeholder", unref(t)("credit.notes_placeholder"))}${_scopeId}>${ssrInterpolate(unref(customerForm).notes)}</textarea></div></form>`);
          } else {
            return [
              createVNode("form", {
                id: "customer-form",
                class: "space-y-4",
                onSubmit: withModifiers(saveCustomer, ["prevent"])
              }, [
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("common.name")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(customerForm).name,
                    "onUpdate:modelValue": ($event) => unref(customerForm).name = $event,
                    placeholder: unref(t)("credit.customer_name"),
                    autofocus: ""
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode("div", { class: "grid gap-3 sm:grid-cols-2" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, toDisplayString(unref(t)("credit.phone")), 1),
                    createVNode(_component_UiInput, {
                      modelValue: unref(customerForm).phone,
                      "onUpdate:modelValue": ($event) => unref(customerForm).phone = $event,
                      placeholder: "+213 5XX XXX XXX"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, toDisplayString(unref(t)("credit.email")), 1),
                    createVNode(_component_UiInput, {
                      modelValue: unref(customerForm).email,
                      "onUpdate:modelValue": ($event) => unref(customerForm).email = $event,
                      type: "email",
                      placeholder: "email@example.com"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("credit.address")), 1),
                  createVNode(_component_UiInput, {
                    modelValue: unref(customerForm).address,
                    "onUpdate:modelValue": ($event) => unref(customerForm).address = $event,
                    placeholder: unref(t)("credit.address_placeholder")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode("div", { class: "grid gap-3 sm:grid-cols-2" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, toDisplayString(unref(t)("credit.city")), 1),
                    createVNode(_component_UiInput, {
                      modelValue: unref(customerForm).city,
                      "onUpdate:modelValue": ($event) => unref(customerForm).city = $event,
                      placeholder: unref(t)("credit.city")
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, toDisplayString(unref(t)("credit.credit_limit")), 1),
                    createVNode(_component_UiInput, {
                      modelValue: unref(customerForm).creditLimit,
                      "onUpdate:modelValue": ($event) => unref(customerForm).creditLimit = $event,
                      modelModifiers: { number: true },
                      type: "number",
                      min: "0",
                      step: "100",
                      placeholder: "0 = No limit"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("credit.notes")), 1),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(customerForm).notes = $event,
                    class: "input min-h-[60px] resize-none",
                    placeholder: unref(t)("credit.notes_placeholder")
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(customerForm).notes]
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/credit/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-C-VWGH1Q.mjs.map

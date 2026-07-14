import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './Modal-BZU919_X.mjs';
import { _ as __nuxt_component_3 } from './Input-Bp6KAjVT.mjs';
import { defineComponent, ref, computed, withAsyncContext, reactive, mergeProps, unref, isRef, withCtx, createVNode, withModifiers, createTextVNode, toDisplayString, withDirectives, createBlock, openBlock, Fragment, renderList, vModelSelect, vModelText, vModelCheckbox, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderList, ssrRenderStyle, ssrRenderClass } from 'vue/server-renderer';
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
    const dateRange = ref("30d");
    const customFrom = ref("");
    const customTo = ref("");
    const dateParams = computed(() => {
      const now = /* @__PURE__ */ new Date();
      let from;
      let to = now;
      switch (dateRange.value) {
        case "today":
          from = /* @__PURE__ */ new Date();
          from.setHours(0, 0, 0, 0);
          break;
        case "7d":
          from = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3);
          break;
        case "30d":
          from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
          break;
        case "90d":
          from = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1e3);
          break;
        case "1y":
          from = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1e3);
          break;
        case "custom":
          from = customFrom.value ? new Date(customFrom.value) : new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
          to = customTo.value ? new Date(customTo.value) : now;
          break;
        default:
          from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
      }
      return {
        startDate: from.toISOString(),
        endDate: to.toISOString()
      };
    });
    const { data: expenses, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/expenses", {
      query: dateParams
    }, "$lBxgke32d4")), __temp = await __temp, __restore(), __temp);
    const { data: categories, refresh: refreshCategories } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/expenses/categories", "$n4bnxl0PxN")), __temp = await __temp, __restore(), __temp);
    const { data: settings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", "$8CCdU88nHM")), __temp = await __temp, __restore(), __temp);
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
    const isExpenseModalOpen = ref(false);
    const editingExpense = ref(null);
    const expenseForm = reactive({
      categoryId: "",
      description: "",
      amount: 0,
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      paymentMethod: "cash",
      reference: "",
      notes: "",
      isRecurring: false
    });
    const isSubmitting = ref(false);
    const isCategoryModalOpen = ref(false);
    const editingCategory = ref(null);
    const categoryForm = reactive({
      name: "",
      description: "",
      color: "#6B7280"
    });
    const activeTab = ref("expenses");
    const paymentMethods = [
      { value: "cash", label: "Cash" },
      { value: "card", label: "Card" },
      { value: "bank_transfer", label: "Bank Transfer" },
      { value: "mobile", label: "Mobile Payment" },
      { value: "check", label: "Check" },
      { value: "other", label: "Other" }
    ];
    const colorOptions = [
      "#EF4444",
      "#F97316",
      "#EAB308",
      "#22C55E",
      "#14B8A6",
      "#3B82F6",
      "#6366F1",
      "#8B5CF6",
      "#EC4899",
      "#6B7280"
    ];
    const totalExpenses = computed(
      () => expenses.value?.reduce((sum, e) => sum + (e.amount || 0), 0) || 0
    );
    const expensesByCategory = computed(() => {
      const grouped = {};
      for (const expense of expenses.value || []) {
        const catId = expense.categoryId || "uncategorized";
        const catName = expense.category?.name || "Uncategorized";
        const catColor = expense.category?.color || "#6B7280";
        if (!grouped[catId]) {
          grouped[catId] = { name: catName, color: catColor, total: 0, count: 0 };
        }
        grouped[catId].total += expense.amount;
        grouped[catId].count += 1;
      }
      return Object.values(grouped).sort((a, b) => b.total - a.total);
    });
    async function saveExpense() {
      if (!expenseForm.description.trim()) {
        toast.warning("Please enter a description");
        return;
      }
      if (expenseForm.amount <= 0) {
        toast.warning("Please enter a valid amount");
        return;
      }
      isSubmitting.value = true;
      try {
        if (editingExpense.value) {
          await $fetch(`/api/expenses/${editingExpense.value.id}`, {
            method: "PUT",
            body: expenseForm
          });
          toast.success("Expense updated successfully");
        } else {
          await $fetch("/api/expenses", {
            method: "POST",
            body: expenseForm
          });
          toast.success("Expense added successfully");
        }
        isExpenseModalOpen.value = false;
        refresh();
      } catch (error) {
        console.error("Failed to save expense:", error);
        toast.error("Failed to save expense");
      } finally {
        isSubmitting.value = false;
      }
    }
    async function saveCategory() {
      if (!categoryForm.name.trim()) {
        toast.warning("Please enter a category name");
        return;
      }
      isSubmitting.value = true;
      try {
        if (editingCategory.value) {
          await $fetch(`/api/expenses/categories/${editingCategory.value.id}`, {
            method: "PUT",
            body: categoryForm
          });
          toast.success("Category updated");
        } else {
          await $fetch("/api/expenses/categories", {
            method: "POST",
            body: categoryForm
          });
          toast.success("Category added");
        }
        isCategoryModalOpen.value = false;
        refreshCategories();
      } catch (error) {
        console.error("Failed to save category:", error);
        toast.error("Failed to save category");
      } finally {
        isSubmitting.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiModal = __nuxt_component_2;
      const _component_UiInput = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><div class="flex items-center justify-between"><div><h1 class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(t)("expenses.title"))}</h1><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("expenses.description"))}</p></div><button class="btn-primary">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:plus",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("expenses.add_expense"))}</button></div><div class="flex flex-wrap items-center gap-3"><div class="flex items-center gap-2 rounded border border-gray-200 bg-white px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:calendar",
        class: "h-3.5 w-3.5 text-gray-400"
      }, null, _parent));
      _push(`<select class="text-xs border-0 bg-transparent focus:ring-0 p-0"><option value="today"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "today") : ssrLooseEqual(unref(dateRange), "today")) ? " selected" : ""}>Today</option><option value="7d"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "7d") : ssrLooseEqual(unref(dateRange), "7d")) ? " selected" : ""}>Last 7 days</option><option value="30d"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "30d") : ssrLooseEqual(unref(dateRange), "30d")) ? " selected" : ""}>Last 30 days</option><option value="90d"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "90d") : ssrLooseEqual(unref(dateRange), "90d")) ? " selected" : ""}>Last 90 days</option><option value="1y"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "1y") : ssrLooseEqual(unref(dateRange), "1y")) ? " selected" : ""}>Last year</option><option value="custom"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "custom") : ssrLooseEqual(unref(dateRange), "custom")) ? " selected" : ""}>Custom range</option></select></div>`);
      if (unref(dateRange) === "custom") {
        _push(`<div class="flex items-center gap-2"><input${ssrRenderAttr("value", unref(customFrom))} type="date" class="text-xs border border-gray-200 rounded px-2 py-1.5"><span class="text-gray-400">to</span><input${ssrRenderAttr("value", unref(customTo))} type="date" class="text-xs border border-gray-200 rounded px-2 py-1.5"></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><div class="card p-4"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:trending-down",
        class: "h-5 w-5 text-red-600"
      }, null, _parent));
      _push(`</div><div><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("expenses.total_expenses"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(formatCurrency(unref(totalExpenses)))}</p></div></div></div><div class="card p-4"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:receipt",
        class: "h-5 w-5 text-blue-600"
      }, null, _parent));
      _push(`</div><div><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("expenses.expense_count"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(expenses)?.length || 0)}</p></div></div></div><div class="card p-4 col-span-2"><p class="text-xs text-gray-500 mb-2">${ssrInterpolate(unref(t)("expenses.by_category"))}</p><div class="flex flex-wrap gap-2"><!--[-->`);
      ssrRenderList(unref(expensesByCategory).slice(0, 5), (cat) => {
        _push(`<div class="flex items-center gap-1.5 text-xs"><span class="w-2 h-2 rounded-full" style="${ssrRenderStyle({ backgroundColor: cat.color })}"></span><span class="text-gray-600">${ssrInterpolate(cat.name)}:</span><span class="font-medium">${ssrInterpolate(formatCurrency(cat.total))}</span></div>`);
      });
      _push(`<!--]--></div></div></div><div class="border-b border-gray-200"><nav class="flex gap-4"><button class="${ssrRenderClass([
        "pb-2 text-sm font-medium border-b-2 transition-colors",
        unref(activeTab) === "expenses" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
      ])}">${ssrInterpolate(unref(t)("expenses.all_expenses"))}</button><button class="${ssrRenderClass([
        "pb-2 text-sm font-medium border-b-2 transition-colors",
        unref(activeTab) === "categories" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
      ])}">${ssrInterpolate(unref(t)("expenses.categories"))}</button></nav></div>`);
      if (unref(activeTab) === "expenses") {
        _push(`<div class="card overflow-hidden">`);
        if (unref(pending)) {
          _push(`<div class="flex justify-center py-8">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:loader-2",
            class: "h-6 w-6 animate-spin text-gray-400"
          }, null, _parent));
          _push(`</div>`);
        } else {
          _push(`<table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("expenses.date"))}</th><th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("expenses.description"))}</th><th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("expenses.category"))}</th><th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("expenses.amount"))}</th><th class="px-4 py-3 w-24"></th></tr></thead><tbody class="divide-y divide-gray-100 bg-white"><!--[-->`);
          ssrRenderList(unref(expenses), (expense) => {
            _push(`<tr class="hover:bg-gray-50 group"><td class="px-4 py-3 text-sm text-gray-600">${ssrInterpolate(formatDate(expense.date))}</td><td class="px-4 py-3"><p class="text-sm font-medium text-gray-900">${ssrInterpolate(expense.description)}</p>`);
            if (expense.reference) {
              _push(`<p class="text-xs text-gray-500"> Ref: ${ssrInterpolate(expense.reference)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</td><td class="px-4 py-3">`);
            if (expense.category) {
              _push(`<span class="inline-flex items-center gap-1.5 text-xs"><span class="w-2 h-2 rounded-full" style="${ssrRenderStyle({ backgroundColor: expense.category.color })}"></span> ${ssrInterpolate(expense.category.name)}</span>`);
            } else {
              _push(`<span class="text-xs text-gray-400">Uncategorized</span>`);
            }
            _push(`</td><td class="px-4 py-3 text-right"><span class="text-sm font-medium text-red-600"> -${ssrInterpolate(formatCurrency(expense.amount))}</span></td><td class="px-4 py-3"><div class="flex justify-end gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"><button class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:pencil",
              class: "h-3.5 w-3.5"
            }, null, _parent));
            _push(`</button><button class="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:trash-2",
              class: "h-3.5 w-3.5"
            }, null, _parent));
            _push(`</button></div></td></tr>`);
          });
          _push(`<!--]-->`);
          if (!unref(expenses)?.length) {
            _push(`<tr><td colspan="5" class="px-4 py-8 text-center text-sm text-gray-500">${ssrInterpolate(unref(t)("expenses.no_expenses"))}</td></tr>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</tbody></table>`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(activeTab) === "categories") {
        _push(`<div class="space-y-3"><div class="flex justify-end"><button class="btn-secondary text-sm">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:plus",
          class: "h-3.5 w-3.5"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(t)("expenses.add_category"))}</button></div><div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
        ssrRenderList(unref(categories), (category) => {
          _push(`<div class="card p-4 hover:shadow-md transition-shadow group"><div class="flex items-start justify-between"><div class="flex items-center gap-3"><div class="w-4 h-4 rounded" style="${ssrRenderStyle({ backgroundColor: category.color })}"></div><div><p class="text-sm font-medium text-gray-900">${ssrInterpolate(category.name)}</p>`);
          if (category.description) {
            _push(`<p class="text-xs text-gray-500">${ssrInterpolate(category.description)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div><div class="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"><button class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:pencil",
            class: "h-3.5 w-3.5"
          }, null, _parent));
          _push(`</button><button class="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:trash-2",
            class: "h-3.5 w-3.5"
          }, null, _parent));
          _push(`</button></div></div></div>`);
        });
        _push(`<!--]-->`);
        if (!unref(categories)?.length) {
          _push(`<div class="col-span-full text-center py-8 text-sm text-gray-500">${ssrInterpolate(unref(t)("expenses.no_categories"))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isExpenseModalOpen),
        "onUpdate:open": ($event) => isRef(isExpenseModalOpen) ? isExpenseModalOpen.value = $event : null,
        title: unref(editingExpense) ? unref(t)("expenses.edit_expense") : unref(t)("expenses.add_expense"),
        size: "md"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(t)("common.cancel"))}</button><button type="submit" form="expense-form" class="btn-primary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>`);
            if (unref(isSubmitting)) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:loader-2",
                class: "h-3.5 w-3.5 animate-spin"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(` ${ssrInterpolate(unref(editingExpense) ? unref(t)("common.update") : unref(t)("common.add"))}</button>`);
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn-secondary",
                disabled: unref(isSubmitting),
                onClick: ($event) => isExpenseModalOpen.value = false
              }, toDisplayString(unref(t)("common.cancel")), 9, ["disabled", "onClick"]),
              createVNode("button", {
                type: "submit",
                form: "expense-form",
                class: "btn-primary",
                disabled: unref(isSubmitting)
              }, [
                unref(isSubmitting) ? (openBlock(), createBlock(_component_Icon, {
                  key: 0,
                  name: "lucide:loader-2",
                  class: "h-3.5 w-3.5 animate-spin"
                })) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(unref(editingExpense) ? unref(t)("common.update") : unref(t)("common.add")), 1)
              ], 8, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form id="expense-form" class="space-y-4"${_scopeId}><div class="grid gap-3 sm:grid-cols-2"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("expenses.amount"))} <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(expenseForm).amount,
              "onUpdate:modelValue": ($event) => unref(expenseForm).amount = $event,
              modelModifiers: { number: true },
              type: "number",
              step: "0.01",
              min: "0"
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("expenses.date"))} <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(expenseForm).date,
              "onUpdate:modelValue": ($event) => unref(expenseForm).date = $event,
              type: "date"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("expenses.description"))} <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(expenseForm).description,
              "onUpdate:modelValue": ($event) => unref(expenseForm).description = $event,
              placeholder: unref(t)("expenses.description_placeholder")
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="grid gap-3 sm:grid-cols-2"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("expenses.category"))}</label><select class="input"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(expenseForm).categoryId) ? ssrLooseContain(unref(expenseForm).categoryId, "") : ssrLooseEqual(unref(expenseForm).categoryId, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("expenses.no_category"))}</option><!--[-->`);
            ssrRenderList(unref(categories), (cat) => {
              _push2(`<option${ssrRenderAttr("value", cat.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(expenseForm).categoryId) ? ssrLooseContain(unref(expenseForm).categoryId, cat.id) : ssrLooseEqual(unref(expenseForm).categoryId, cat.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(cat.name)}</option>`);
            });
            _push2(`<!--]--></select></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("expenses.payment_method"))}</label><select class="input"${_scopeId}><!--[-->`);
            ssrRenderList(paymentMethods, (method) => {
              _push2(`<option${ssrRenderAttr("value", method.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(expenseForm).paymentMethod) ? ssrLooseContain(unref(expenseForm).paymentMethod, method.value) : ssrLooseEqual(unref(expenseForm).paymentMethod, method.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(method.label)}</option>`);
            });
            _push2(`<!--]--></select></div></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("expenses.reference"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(expenseForm).reference,
              "onUpdate:modelValue": ($event) => unref(expenseForm).reference = $event,
              placeholder: unref(t)("expenses.reference_placeholder")
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("expenses.notes"))}</label><textarea class="input min-h-[60px] resize-none"${ssrRenderAttr("placeholder", unref(t)("expenses.notes_placeholder"))}${_scopeId}>${ssrInterpolate(unref(expenseForm).notes)}</textarea></div><div class="flex items-center gap-2"${_scopeId}><input id="isRecurring"${ssrIncludeBooleanAttr(Array.isArray(unref(expenseForm).isRecurring) ? ssrLooseContain(unref(expenseForm).isRecurring, null) : unref(expenseForm).isRecurring) ? " checked" : ""} type="checkbox" class="rounded border-gray-300"${_scopeId}><label for="isRecurring" class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(unref(t)("expenses.recurring"))}</label></div></form>`);
          } else {
            return [
              createVNode("form", {
                id: "expense-form",
                class: "space-y-4",
                onSubmit: withModifiers(saveExpense, ["prevent"])
              }, [
                createVNode("div", { class: "grid gap-3 sm:grid-cols-2" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, [
                      createTextVNode(toDisplayString(unref(t)("expenses.amount")) + " ", 1),
                      createVNode("span", { class: "text-red-500" }, "*")
                    ]),
                    createVNode(_component_UiInput, {
                      modelValue: unref(expenseForm).amount,
                      "onUpdate:modelValue": ($event) => unref(expenseForm).amount = $event,
                      modelModifiers: { number: true },
                      type: "number",
                      step: "0.01",
                      min: "0"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, [
                      createTextVNode(toDisplayString(unref(t)("expenses.date")) + " ", 1),
                      createVNode("span", { class: "text-red-500" }, "*")
                    ]),
                    createVNode(_component_UiInput, {
                      modelValue: unref(expenseForm).date,
                      "onUpdate:modelValue": ($event) => unref(expenseForm).date = $event,
                      type: "date"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("expenses.description")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(expenseForm).description,
                    "onUpdate:modelValue": ($event) => unref(expenseForm).description = $event,
                    placeholder: unref(t)("expenses.description_placeholder")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode("div", { class: "grid gap-3 sm:grid-cols-2" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, toDisplayString(unref(t)("expenses.category")), 1),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(expenseForm).categoryId = $event,
                      class: "input"
                    }, [
                      createVNode("option", { value: "" }, toDisplayString(unref(t)("expenses.no_category")), 1),
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(categories), (cat) => {
                        return openBlock(), createBlock("option", {
                          key: cat.id,
                          value: cat.id
                        }, toDisplayString(cat.name), 9, ["value"]);
                      }), 128))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(expenseForm).categoryId]
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, toDisplayString(unref(t)("expenses.payment_method")), 1),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(expenseForm).paymentMethod = $event,
                      class: "input"
                    }, [
                      (openBlock(), createBlock(Fragment, null, renderList(paymentMethods, (method) => {
                        return createVNode("option", {
                          key: method.value,
                          value: method.value
                        }, toDisplayString(method.label), 9, ["value"]);
                      }), 64))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(expenseForm).paymentMethod]
                    ])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("expenses.reference")), 1),
                  createVNode(_component_UiInput, {
                    modelValue: unref(expenseForm).reference,
                    "onUpdate:modelValue": ($event) => unref(expenseForm).reference = $event,
                    placeholder: unref(t)("expenses.reference_placeholder")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("expenses.notes")), 1),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(expenseForm).notes = $event,
                    class: "input min-h-[60px] resize-none",
                    placeholder: unref(t)("expenses.notes_placeholder")
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(expenseForm).notes]
                  ])
                ]),
                createVNode("div", { class: "flex items-center gap-2" }, [
                  withDirectives(createVNode("input", {
                    id: "isRecurring",
                    "onUpdate:modelValue": ($event) => unref(expenseForm).isRecurring = $event,
                    type: "checkbox",
                    class: "rounded border-gray-300"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelCheckbox, unref(expenseForm).isRecurring]
                  ]),
                  createVNode("label", {
                    for: "isRecurring",
                    class: "text-sm text-gray-600"
                  }, toDisplayString(unref(t)("expenses.recurring")), 1)
                ])
              ], 32)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(isCategoryModalOpen),
        "onUpdate:open": ($event) => isRef(isCategoryModalOpen) ? isCategoryModalOpen.value = $event : null,
        title: unref(editingCategory) ? unref(t)("expenses.edit_category") : unref(t)("expenses.add_category"),
        size: "sm"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(t)("common.cancel"))}</button><button type="submit" form="category-form" class="btn-primary"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(editingCategory) ? unref(t)("common.update") : unref(t)("common.add"))}</button>`);
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn-secondary",
                disabled: unref(isSubmitting),
                onClick: ($event) => isCategoryModalOpen.value = false
              }, toDisplayString(unref(t)("common.cancel")), 9, ["disabled", "onClick"]),
              createVNode("button", {
                type: "submit",
                form: "category-form",
                class: "btn-primary",
                disabled: unref(isSubmitting)
              }, toDisplayString(unref(editingCategory) ? unref(t)("common.update") : unref(t)("common.add")), 9, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form id="category-form" class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("common.name"))} <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(categoryForm).name,
              "onUpdate:modelValue": ($event) => unref(categoryForm).name = $event,
              placeholder: unref(t)("expenses.category_name")
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("expenses.description"))}</label>`);
            _push2(ssrRenderComponent(_component_UiInput, {
              modelValue: unref(categoryForm).description,
              "onUpdate:modelValue": ($event) => unref(categoryForm).description = $event,
              placeholder: unref(t)("expenses.category_description")
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("expenses.color"))}</label><div class="flex flex-wrap gap-2 mt-1"${_scopeId}><!--[-->`);
            ssrRenderList(colorOptions, (color) => {
              _push2(`<button type="button" class="${ssrRenderClass([unref(categoryForm).color === color ? "border-gray-900 scale-110" : "border-transparent", "w-6 h-6 rounded border-2 transition-all"])}" style="${ssrRenderStyle({ backgroundColor: color })}"${_scopeId}></button>`);
            });
            _push2(`<!--]--></div></div></form>`);
          } else {
            return [
              createVNode("form", {
                id: "category-form",
                class: "space-y-4",
                onSubmit: withModifiers(saveCategory, ["prevent"])
              }, [
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, [
                    createTextVNode(toDisplayString(unref(t)("common.name")) + " ", 1),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode(_component_UiInput, {
                    modelValue: unref(categoryForm).name,
                    "onUpdate:modelValue": ($event) => unref(categoryForm).name = $event,
                    placeholder: unref(t)("expenses.category_name")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("expenses.description")), 1),
                  createVNode(_component_UiInput, {
                    modelValue: unref(categoryForm).description,
                    "onUpdate:modelValue": ($event) => unref(categoryForm).description = $event,
                    placeholder: unref(t)("expenses.category_description")
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("expenses.color")), 1),
                  createVNode("div", { class: "flex flex-wrap gap-2 mt-1" }, [
                    (openBlock(), createBlock(Fragment, null, renderList(colorOptions, (color) => {
                      return createVNode("button", {
                        key: color,
                        type: "button",
                        class: ["w-6 h-6 rounded border-2 transition-all", unref(categoryForm).color === color ? "border-gray-900 scale-110" : "border-transparent"],
                        style: { backgroundColor: color },
                        onClick: ($event) => unref(categoryForm).color = color
                      }, null, 14, ["onClick"]);
                    }), 64))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/expenses/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-B2l8l3Sd.mjs.map

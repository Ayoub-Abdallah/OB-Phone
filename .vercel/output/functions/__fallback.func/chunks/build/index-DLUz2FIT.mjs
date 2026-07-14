import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './Modal-BZU919_X.mjs';
import { defineComponent, withAsyncContext, ref, reactive, watch, computed, mergeProps, unref, isRef, withCtx, createVNode, withModifiers, createTextVNode, toDisplayString, withDirectives, vModelText, createBlock, createCommentVNode, openBlock, Fragment, renderList, vModelSelect, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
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
    const { data: settings, refresh: refreshSettings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/zakat/settings", "$rbj1TAfMe7")), __temp = await __temp, __restore(), __temp);
    const { data: history, refresh: refreshHistory } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/zakat/history", "$PTgGM7s2DV")), __temp = await __temp, __restore(), __temp);
    const isCalculating = ref(false);
    const calculationResult = ref(null);
    const showSettingsModal = ref(false);
    const showPayModal = ref(false);
    const selectedRecord = ref(null);
    const isSaving = ref(false);
    const settingsForm = reactive({
      nisabGoldGrams: 85,
      goldPricePerGram: 0,
      currency: "DZD",
      zakatRate: 2.5,
      cashBalance: 0,
      receivables: 0,
      otherAssets: 0,
      shortTermLiabilities: 0,
      hawlStartDate: ""
    });
    const paymentForm = reactive({
      paidAmount: 0,
      paymentMethod: "",
      paymentReference: "",
      notes: ""
    });
    watch(settings, (newSettings) => {
      if (newSettings) {
        settingsForm.nisabGoldGrams = newSettings.nisabGoldGrams || 85;
        settingsForm.goldPricePerGram = newSettings.goldPricePerGram || 0;
        settingsForm.currency = newSettings.currency || "DZD";
        settingsForm.zakatRate = newSettings.zakatRate || 2.5;
        settingsForm.cashBalance = newSettings.cashBalance || 0;
        settingsForm.receivables = newSettings.receivables || 0;
        settingsForm.otherAssets = newSettings.otherAssets || 0;
        settingsForm.shortTermLiabilities = newSettings.shortTermLiabilities || 0;
        settingsForm.hawlStartDate = newSettings.hawlStartDate ? new Date(newSettings.hawlStartDate).toISOString().split("T")[0] : "";
      }
    }, { immediate: true });
    const computedNisabValue = computed(() => {
      return settingsForm.nisabGoldGrams * settingsForm.goldPricePerGram;
    });
    async function saveSettings() {
      isSaving.value = true;
      try {
        await $fetch("/api/zakat/settings", {
          method: "POST",
          body: settingsForm
        });
        toast.success(t("app.saved"));
        showSettingsModal.value = false;
        refreshSettings();
      } catch (error) {
        toast.error(error.message || t("errors.server_error"));
      } finally {
        isSaving.value = false;
      }
    }
    async function markAsPaid() {
      if (!selectedRecord.value) return;
      isSaving.value = true;
      try {
        await $fetch(`/api/zakat/${selectedRecord.value.id}/pay`, {
          method: "POST",
          body: paymentForm
        });
        toast.success(t("zakat.marked_paid"));
        showPayModal.value = false;
        refreshHistory();
      } catch (error) {
        toast.error(error.message || t("errors.server_error"));
      } finally {
        isSaving.value = false;
      }
    }
    const formatCurrency = (value) => {
      const currency = settings.value?.currency || "DZD";
      if (currency === "DZD") {
        return new Intl.NumberFormat(locale.value === "ar" ? "ar-DZ" : "fr-DZ", {
          style: "decimal",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }).format(value) + " DA";
      }
      return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency
      }).format(value);
    };
    const formatDate = (date) => {
      return new Intl.DateTimeFormat(locale.value === "ar" ? "ar-DZ" : "fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }).format(new Date(date));
    };
    const paymentMethods = [
      { value: "cash", label: t("zakat.payment_cash") },
      { value: "bank", label: t("zakat.payment_bank") },
      { value: "charity", label: t("zakat.payment_charity") },
      { value: "other", label: t("zakat.payment_other") }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiModal = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center justify-between"><div><h1 class="text-xl font-semibold text-gray-900 flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:coins",
        class: "h-6 w-6 text-primary-600"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("zakat.title"))}</h1><p class="text-sm text-gray-500 mt-1">${ssrInterpolate(unref(t)("zakat.description"))}</p></div><div class="flex gap-2"><button class="btn-secondary">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:settings",
        class: "h-4 w-4"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("zakat.settings"))}</button><button class="btn-primary"${ssrIncludeBooleanAttr(unref(isCalculating)) ? " disabled" : ""}>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(isCalculating) ? "lucide:loader-2" : "lucide:calculator",
        class: ["h-4 w-4", { "animate-spin": unref(isCalculating) }]
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("zakat.calculate"))}</button></div></div><div class="grid grid-cols-1 md:grid-cols-3 gap-4"><div class="card p-4"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:scale",
        class: "h-5 w-5 text-amber-600"
      }, null, _parent));
      _push(`</div><div><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("zakat.nisab_threshold"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(formatCurrency(unref(settings)?.nisabValue || 0))}</p><p class="text-xs text-gray-400">${ssrInterpolate(unref(settings)?.nisabGoldGrams || 85)}g × ${ssrInterpolate(formatCurrency(unref(settings)?.goldPricePerGram || 0))}/g </p></div></div></div><div class="card p-4"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:percent",
        class: "h-5 w-5 text-green-600"
      }, null, _parent));
      _push(`</div><div><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("zakat.rate"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(settings)?.zakatRate || 2.5)}%</p><p class="text-xs text-gray-400">${ssrInterpolate(unref(t)("zakat.standard_rate"))}</p></div></div></div><div class="card p-4"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:calendar",
        class: "h-5 w-5 text-blue-600"
      }, null, _parent));
      _push(`</div><div><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("zakat.hawl_start"))}</p><p class="text-lg font-semibold text-gray-900">${ssrInterpolate(unref(settings)?.hawlStartDate ? formatDate(unref(settings).hawlStartDate) : unref(t)("zakat.not_set"))}</p><p class="text-xs text-gray-400">${ssrInterpolate(unref(t)("zakat.lunar_year"))}</p></div></div></div></div>`);
      if (unref(calculationResult)) {
        _push(`<div class="card overflow-hidden"><div class="border-b border-gray-100 bg-gray-50 px-6 py-4"><h2 class="font-semibold text-gray-900 flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:calculator",
          class: "h-5 w-5 text-primary-600"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(t)("zakat.current_calculation"))}</h2></div><div class="p-6"><div class="grid grid-cols-1 lg:grid-cols-2 gap-8"><div><h3 class="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:wallet",
          class: "h-4 w-4"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(t)("zakat.assets_breakdown"))}</h3><div class="space-y-3"><div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-600">${ssrInterpolate(unref(t)("zakat.inventory_value"))}</span><span class="font-medium text-gray-900">${ssrInterpolate(formatCurrency(unref(calculationResult).inventoryValue))}</span></div><div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-600">${ssrInterpolate(unref(t)("zakat.cash_balance"))}</span><span class="font-medium text-gray-900">${ssrInterpolate(formatCurrency(unref(calculationResult).cashBalance))}</span></div><div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-600">${ssrInterpolate(unref(t)("zakat.receivables"))}</span><span class="font-medium text-gray-900">${ssrInterpolate(formatCurrency(unref(calculationResult).receivables))}</span></div><div class="flex justify-between items-center py-2 border-b border-gray-100"><span class="text-sm text-gray-600">${ssrInterpolate(unref(t)("zakat.other_assets"))}</span><span class="font-medium text-gray-900">${ssrInterpolate(formatCurrency(unref(calculationResult).otherAssets))}</span></div><div class="flex justify-between items-center py-2 bg-gray-50 px-3 rounded-lg"><span class="text-sm font-medium text-gray-700">${ssrInterpolate(unref(t)("zakat.total_assets"))}</span><span class="font-bold text-gray-900">${ssrInterpolate(formatCurrency(unref(calculationResult).totalAssets))}</span></div></div><h3 class="text-sm font-medium text-gray-700 mt-6 mb-4 flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:minus-circle",
          class: "h-4 w-4"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(t)("zakat.liabilities"))}</h3><div class="flex justify-between items-center py-2 bg-red-50 px-3 rounded-lg"><span class="text-sm text-red-700">${ssrInterpolate(unref(t)("zakat.short_term_liabilities"))}</span><span class="font-medium text-red-700">-${ssrInterpolate(formatCurrency(unref(calculationResult).shortTermLiabilities))}</span></div></div><div><h3 class="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:calculator",
          class: "h-4 w-4"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(t)("zakat.calculation"))}</h3><div class="space-y-4"><div class="p-4 bg-gray-50 rounded-lg"><div class="flex justify-between items-center"><span class="text-sm text-gray-600">${ssrInterpolate(unref(t)("zakat.net_zakatable_assets"))}</span><span class="text-xl font-bold text-gray-900">${ssrInterpolate(formatCurrency(unref(calculationResult).netZakatableAssets))}</span></div></div><div class="${ssrRenderClass([unref(calculationResult).meetsNisab ? "border-green-200 bg-green-50" : "border-gray-200 bg-gray-50", "p-4 rounded-lg border-2"])}"><div class="flex items-center justify-between mb-2"><span class="${ssrRenderClass([unref(calculationResult).meetsNisab ? "text-green-700" : "text-gray-700", "text-sm font-medium"])}">${ssrInterpolate(unref(t)("zakat.nisab_comparison"))}</span><span class="${ssrRenderClass([unref(calculationResult).meetsNisab ? "bg-green-200 text-green-800" : "bg-gray-200 text-gray-700", "px-2 py-1 rounded-full text-xs font-medium"])}">${ssrInterpolate(unref(calculationResult).meetsNisab ? unref(t)("zakat.nisab_met") : unref(t)("zakat.nisab_not_met"))}</span></div><div class="text-sm text-gray-600">${ssrInterpolate(formatCurrency(unref(calculationResult).netZakatableAssets))} ${ssrInterpolate(unref(calculationResult).meetsNisab ? "≥" : "<")} ${ssrInterpolate(formatCurrency(unref(calculationResult).nisabValue))}</div></div><div class="${ssrRenderClass([unref(calculationResult).meetsNisab ? "bg-primary-600" : "bg-gray-200", "p-6 rounded-lg text-center"])}"><p class="${ssrRenderClass([unref(calculationResult).meetsNisab ? "text-primary-100" : "text-gray-600", "text-sm mb-2"])}">${ssrInterpolate(unref(t)("zakat.zakat_due"))}</p><p class="${ssrRenderClass([unref(calculationResult).meetsNisab ? "text-white" : "text-gray-500", "text-3xl font-bold"])}">${ssrInterpolate(formatCurrency(unref(calculationResult).zakatAmount))}</p><p class="${ssrRenderClass([unref(calculationResult).meetsNisab ? "text-primary-200" : "text-gray-500", "text-xs mt-2"])}">${ssrInterpolate(unref(calculationResult).zakatRate)}% × ${ssrInterpolate(formatCurrency(unref(calculationResult).netZakatableAssets))}</p></div>`);
        if (unref(calculationResult).meetsNisab) {
          _push(`<button class="w-full btn-primary"${ssrIncludeBooleanAttr(unref(isSaving)) ? " disabled" : ""}>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:save",
            class: "h-4 w-4"
          }, null, _parent));
          _push(` ${ssrInterpolate(unref(t)("zakat.record_calculation"))}</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="card overflow-hidden"><div class="border-b border-gray-100 bg-gray-50 px-6 py-4"><h2 class="font-semibold text-gray-900 flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:history",
        class: "h-5 w-5 text-gray-600"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(t)("zakat.history"))}</h2></div><div class="overflow-x-auto"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("app.date"))}</th><th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("zakat.net_assets"))}</th><th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("zakat.zakat_amount"))}</th><th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("zakat.status"))}</th><th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">${ssrInterpolate(unref(t)("app.actions"))}</th></tr></thead><tbody class="bg-white divide-y divide-gray-200"><!--[-->`);
      ssrRenderList(unref(history), (record) => {
        _push(`<tr class="hover:bg-gray-50"><td class="px-6 py-4 whitespace-nowrap"><span class="text-sm text-gray-900">${ssrInterpolate(formatDate(record.zakatDate))}</span></td><td class="px-6 py-4 whitespace-nowrap text-right"><span class="text-sm font-medium text-gray-900">${ssrInterpolate(formatCurrency(record.netZakatableAssets))}</span></td><td class="px-6 py-4 whitespace-nowrap text-right"><span class="text-sm font-bold text-primary-600">${ssrInterpolate(formatCurrency(record.zakatAmount))}</span></td><td class="px-6 py-4 whitespace-nowrap text-center"><span class="${ssrRenderClass([record.isPaid ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800", "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium"])}">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: record.isPaid ? "lucide:check-circle" : "lucide:clock",
          class: "h-3 w-3"
        }, null, _parent));
        _push(` ${ssrInterpolate(record.isPaid ? unref(t)("zakat.paid") : unref(t)("zakat.pending"))}</span></td><td class="px-6 py-4 whitespace-nowrap text-right"><div class="flex items-center justify-end gap-2">`);
        if (!record.isPaid) {
          _push(`<button class="text-green-600 hover:text-green-800"${ssrRenderAttr("title", unref(t)("zakat.mark_paid"))}>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:check",
            class: "h-4 w-4"
          }, null, _parent));
          _push(`</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<button class="text-red-600 hover:text-red-800"${ssrRenderAttr("title", unref(t)("app.delete"))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:trash-2",
          class: "h-4 w-4"
        }, null, _parent));
        _push(`</button></div></td></tr>`);
      });
      _push(`<!--]-->`);
      if (!unref(history)?.length) {
        _push(`<tr><td colspan="5" class="px-6 py-12 text-center">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:inbox",
          class: "h-12 w-12 text-gray-300 mx-auto mb-3"
        }, null, _parent));
        _push(`<p class="text-sm text-gray-500">${ssrInterpolate(unref(t)("zakat.no_history"))}</p></td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div>`);
      _push(ssrRenderComponent(_component_UiModal, {
        open: unref(showSettingsModal),
        "onUpdate:open": ($event) => isRef(showSettingsModal) ? showSettingsModal.value = $event : null,
        title: unref(t)("zakat.settings"),
        size: "lg"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${_scopeId}>${ssrInterpolate(unref(t)("app.cancel"))}</button><button type="submit" class="btn-primary"${ssrIncludeBooleanAttr(unref(isSaving)) ? " disabled" : ""}${_scopeId}>`);
            if (unref(isSaving)) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:loader-2",
                class: "h-4 w-4 animate-spin"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(` ${ssrInterpolate(unref(t)("app.save"))}</button>`);
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn-secondary",
                onClick: ($event) => showSettingsModal.value = false
              }, toDisplayString(unref(t)("app.cancel")), 9, ["onClick"]),
              createVNode("button", {
                type: "submit",
                class: "btn-primary",
                disabled: unref(isSaving),
                onClick: saveSettings
              }, [
                unref(isSaving) ? (openBlock(), createBlock(_component_Icon, {
                  key: 0,
                  name: "lucide:loader-2",
                  class: "h-4 w-4 animate-spin"
                })) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(unref(t)("app.save")), 1)
              ], 8, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-6"${_scopeId}><div class="space-y-4"${_scopeId}><h3 class="font-medium text-gray-900 flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:scale",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("zakat.nisab_settings"))}</h3><div class="grid grid-cols-2 gap-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.gold_grams"))}</label><input${ssrRenderAttr("value", unref(settingsForm).nisabGoldGrams)} type="number" step="0.01" class="input"${_scopeId}><p class="text-xs text-gray-500 mt-1"${_scopeId}>${ssrInterpolate(unref(t)("zakat.standard_85g"))}</p></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.gold_price_per_gram"))}</label><input${ssrRenderAttr("value", unref(settingsForm).goldPricePerGram)} type="number" step="0.01" class="input"${_scopeId}></div></div><div class="p-3 bg-amber-50 rounded-lg"${_scopeId}><p class="text-sm text-amber-800"${_scopeId}><strong${_scopeId}>${ssrInterpolate(unref(t)("zakat.calculated_nisab"))}:</strong> ${ssrInterpolate(formatCurrency(unref(computedNisabValue)))}</p></div><div class="grid grid-cols-2 gap-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.rate"))} (%)</label><input${ssrRenderAttr("value", unref(settingsForm).zakatRate)} type="number" step="0.1" class="input"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.hawl_start"))}</label><input${ssrRenderAttr("value", unref(settingsForm).hawlStartDate)} type="date" class="input"${_scopeId}></div></div></div><div class="space-y-4 border-t pt-6"${_scopeId}><h3 class="font-medium text-gray-900 flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:wallet",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("zakat.manual_assets"))}</h3><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("zakat.manual_assets_desc"))}</p><div class="grid grid-cols-2 gap-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.cash_balance"))}</label><input${ssrRenderAttr("value", unref(settingsForm).cashBalance)} type="number" step="0.01" class="input"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.receivables"))}</label><input${ssrRenderAttr("value", unref(settingsForm).receivables)} type="number" step="0.01" class="input"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.other_assets"))}</label><input${ssrRenderAttr("value", unref(settingsForm).otherAssets)} type="number" step="0.01" class="input"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.short_term_liabilities"))}</label><input${ssrRenderAttr("value", unref(settingsForm).shortTermLiabilities)} type="number" step="0.01" class="input"${_scopeId}></div></div></div></form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(saveSettings, ["prevent"]),
                class: "space-y-6"
              }, [
                createVNode("div", { class: "space-y-4" }, [
                  createVNode("h3", { class: "font-medium text-gray-900 flex items-center gap-2" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:scale",
                      class: "h-4 w-4"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("zakat.nisab_settings")), 1)
                  ]),
                  createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.gold_grams")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(settingsForm).nisabGoldGrams = $event,
                        type: "number",
                        step: "0.01",
                        class: "input"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [
                          vModelText,
                          unref(settingsForm).nisabGoldGrams,
                          void 0,
                          { number: true }
                        ]
                      ]),
                      createVNode("p", { class: "text-xs text-gray-500 mt-1" }, toDisplayString(unref(t)("zakat.standard_85g")), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.gold_price_per_gram")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(settingsForm).goldPricePerGram = $event,
                        type: "number",
                        step: "0.01",
                        class: "input"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [
                          vModelText,
                          unref(settingsForm).goldPricePerGram,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "p-3 bg-amber-50 rounded-lg" }, [
                    createVNode("p", { class: "text-sm text-amber-800" }, [
                      createVNode("strong", null, toDisplayString(unref(t)("zakat.calculated_nisab")) + ":", 1),
                      createTextVNode(" " + toDisplayString(formatCurrency(unref(computedNisabValue))), 1)
                    ])
                  ]),
                  createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.rate")) + " (%)", 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(settingsForm).zakatRate = $event,
                        type: "number",
                        step: "0.1",
                        class: "input"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [
                          vModelText,
                          unref(settingsForm).zakatRate,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.hawl_start")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(settingsForm).hawlStartDate = $event,
                        type: "date",
                        class: "input"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(settingsForm).hawlStartDate]
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "space-y-4 border-t pt-6" }, [
                  createVNode("h3", { class: "font-medium text-gray-900 flex items-center gap-2" }, [
                    createVNode(_component_Icon, {
                      name: "lucide:wallet",
                      class: "h-4 w-4"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("zakat.manual_assets")), 1)
                  ]),
                  createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(unref(t)("zakat.manual_assets_desc")), 1),
                  createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.cash_balance")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(settingsForm).cashBalance = $event,
                        type: "number",
                        step: "0.01",
                        class: "input"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [
                          vModelText,
                          unref(settingsForm).cashBalance,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.receivables")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(settingsForm).receivables = $event,
                        type: "number",
                        step: "0.01",
                        class: "input"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [
                          vModelText,
                          unref(settingsForm).receivables,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.other_assets")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(settingsForm).otherAssets = $event,
                        type: "number",
                        step: "0.01",
                        class: "input"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [
                          vModelText,
                          unref(settingsForm).otherAssets,
                          void 0,
                          { number: true }
                        ]
                      ])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.short_term_liabilities")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(settingsForm).shortTermLiabilities = $event,
                        type: "number",
                        step: "0.01",
                        class: "input"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [
                          vModelText,
                          unref(settingsForm).shortTermLiabilities,
                          void 0,
                          { number: true }
                        ]
                      ])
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
        open: unref(showPayModal),
        "onUpdate:open": ($event) => isRef(showPayModal) ? showPayModal.value = $event : null,
        title: unref(t)("zakat.mark_paid"),
        size: "md"
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn-secondary"${_scopeId}>${ssrInterpolate(unref(t)("app.cancel"))}</button><button type="submit" class="btn-primary"${ssrIncludeBooleanAttr(unref(isSaving)) ? " disabled" : ""}${_scopeId}>`);
            if (unref(isSaving)) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:loader-2",
                class: "h-4 w-4 animate-spin"
              }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:check",
                class: "h-4 w-4"
              }, null, _parent2, _scopeId));
            }
            _push2(` ${ssrInterpolate(unref(t)("zakat.confirm_payment"))}</button>`);
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn-secondary",
                onClick: ($event) => showPayModal.value = false
              }, toDisplayString(unref(t)("app.cancel")), 9, ["onClick"]),
              createVNode("button", {
                type: "submit",
                class: "btn-primary",
                disabled: unref(isSaving),
                onClick: markAsPaid
              }, [
                unref(isSaving) ? (openBlock(), createBlock(_component_Icon, {
                  key: 0,
                  name: "lucide:loader-2",
                  class: "h-4 w-4 animate-spin"
                })) : (openBlock(), createBlock(_component_Icon, {
                  key: 1,
                  name: "lucide:check",
                  class: "h-4 w-4"
                })),
                createTextVNode(" " + toDisplayString(unref(t)("zakat.confirm_payment")), 1)
              ], 8, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.paid_amount"))}</label><input${ssrRenderAttr("value", unref(paymentForm).paidAmount)} type="number" step="0.01" class="input" required${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.payment_method"))}</label><select class="input"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(paymentForm).paymentMethod) ? ssrLooseContain(unref(paymentForm).paymentMethod, "") : ssrLooseEqual(unref(paymentForm).paymentMethod, "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(unref(t)("app.select"))}</option><!--[-->`);
            ssrRenderList(paymentMethods, (method) => {
              _push2(`<option${ssrRenderAttr("value", method.value)}${ssrIncludeBooleanAttr(Array.isArray(unref(paymentForm).paymentMethod) ? ssrLooseContain(unref(paymentForm).paymentMethod, method.value) : ssrLooseEqual(unref(paymentForm).paymentMethod, method.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(method.label)}</option>`);
            });
            _push2(`<!--]--></select></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.payment_reference"))}</label><input${ssrRenderAttr("value", unref(paymentForm).paymentReference)} type="text" class="input"${ssrRenderAttr("placeholder", unref(t)("zakat.receipt_number"))}${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>${ssrInterpolate(unref(t)("zakat.notes"))}</label><textarea class="input min-h-[80px]"${_scopeId}>${ssrInterpolate(unref(paymentForm).notes)}</textarea></div></form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(markAsPaid, ["prevent"]),
                class: "space-y-4"
              }, [
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.paid_amount")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(paymentForm).paidAmount = $event,
                    type: "number",
                    step: "0.01",
                    class: "input",
                    required: ""
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [
                      vModelText,
                      unref(paymentForm).paidAmount,
                      void 0,
                      { number: true }
                    ]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.payment_method")), 1),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(paymentForm).paymentMethod = $event,
                    class: "input"
                  }, [
                    createVNode("option", { value: "" }, toDisplayString(unref(t)("app.select")), 1),
                    (openBlock(), createBlock(Fragment, null, renderList(paymentMethods, (method) => {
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
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.payment_reference")), 1),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(paymentForm).paymentReference = $event,
                    type: "text",
                    class: "input",
                    placeholder: unref(t)("zakat.receipt_number")
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(paymentForm).paymentReference]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, toDisplayString(unref(t)("zakat.notes")), 1),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(paymentForm).notes = $event,
                    class: "input min-h-[80px]"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(paymentForm).notes]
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/zakat/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DLUz2FIT.mjs.map

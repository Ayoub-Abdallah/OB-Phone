import { _ as __nuxt_component_2$1 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, ref, withAsyncContext, computed, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderComponent, ssrRenderClass, ssrRenderList } from 'vue/server-renderer';
import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { Line, Doughnut, Bar } from 'vue-chartjs';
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
  __name: "StatCard",
  __ssrInlineRender: true,
  props: {
    title: {},
    value: {},
    icon: {},
    iconColor: { default: "default" },
    trend: {}
  },
  setup(__props) {
    const props = __props;
    const iconColorClasses = computed(() => {
      const colors = {
        default: "text-gray-500",
        success: "text-emerald-600",
        warning: "text-amber-600",
        destructive: "text-red-600",
        error: "text-red-600",
        primary: "text-primary-600"
      };
      return colors[props.iconColor] || colors.default;
    });
    const iconBgClasses = computed(() => {
      const colors = {
        default: "bg-gray-100",
        success: "bg-emerald-50",
        warning: "bg-amber-50",
        destructive: "bg-red-50",
        error: "bg-red-50",
        primary: "bg-primary-50"
      };
      return colors[props.iconColor] || colors.default;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md" }, _attrs))}><div class="flex items-center justify-between"><p class="text-sm font-medium text-gray-500">${ssrInterpolate(__props.title)}</p><div class="${ssrRenderClass([unref(iconBgClasses), "flex h-8 w-8 items-center justify-center rounded-lg"])}">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.icon,
        class: ["h-4 w-4", unref(iconColorClasses)]
      }, null, _parent));
      _push(`</div></div><div class="mt-4 flex items-baseline gap-2"><h3 class="text-2xl font-semibold text-gray-900 tracking-tight">${ssrInterpolate(__props.value)}</h3>`);
      if (__props.trend) {
        _push(`<span class="${ssrRenderClass([__props.trend.isPositive ? "text-emerald-600" : "text-red-600", "flex items-center text-xs font-medium"])}">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: __props.trend.isPositive ? "lucide:trending-up" : "lucide:trending-down",
          class: "mr-1 h-3 w-3"
        }, null, _parent));
        _push(` ${ssrInterpolate(__props.trend.value)}% </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/StatCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main$1, { __name: "UiStatCard" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const dateRange = ref("30d");
    const customFrom = ref("");
    const customTo = ref("");
    const sourceFilter = ref("");
    const isLoading = ref(true);
    const todayStart = /* @__PURE__ */ new Date();
    todayStart.setHours(0, 0, 0, 0);
    const { data: summaryData, refresh: refreshSummary } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/finance/summary", {
      query: computed(() => {
        if (dateRange.value === "custom" && customFrom.value && customTo.value) {
          return { from: customFrom.value, to: customTo.value, ...sourceFilter.value ? { source: sourceFilter.value } : {} };
        }
        const now = /* @__PURE__ */ new Date();
        let from = /* @__PURE__ */ new Date();
        switch (dateRange.value) {
          case "today":
            from.setHours(0, 0, 0, 0);
            break;
          case "30d":
            from.setDate(from.getDate() - 30);
            break;
          case "90d":
            from.setDate(from.getDate() - 90);
            break;
          case "1y":
            from.setFullYear(from.getFullYear() - 1);
            break;
        }
        const pad = (n) => n.toString().padStart(2, "0");
        const toLocal = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        return { from: toLocal(from), to: toLocal(now), ...sourceFilter.value ? { source: sourceFilter.value } : {} };
      })
    }, "$44LDhs_FVI")), __temp = await __temp, __restore(), __temp);
    const { data: chartData, refresh: refreshCharts } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/finance/chart-data", {
      query: computed(() => {
        const srcParam = sourceFilter.value ? { source: sourceFilter.value } : {};
        if (dateRange.value === "today") {
          const now = /* @__PURE__ */ new Date();
          const from = /* @__PURE__ */ new Date();
          from.setHours(0, 0, 0, 0);
          const pad = (n) => n.toString().padStart(2, "0");
          const toLocal = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
          return { from: toLocal(from), to: toLocal(now), ...srcParam };
        }
        return { range: dateRange.value, ...srcParam };
      })
    }, "$Yx-19VZ_nN")), __temp = await __temp, __restore(), __temp);
    const { data: settings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", "$tseu4fHzf7")), __temp = await __temp, __restore(), __temp);
    const currency = computed(() => settings.value?.currency || "DZD");
    isLoading.value = false;
    watch([dateRange, sourceFilter], () => {
      if (dateRange.value !== "custom") {
        refreshSummary();
        refreshCharts();
      }
    });
    const applyCustomRange = () => {
      if (customFrom.value && customTo.value) {
        refreshSummary();
        refreshCharts();
      }
    };
    const formatCurrency = (value) => {
      return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: currency.value,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(value);
    };
    const formatCurrencyFull = (value) => {
      return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: currency.value
      }).format(value);
    };
    const revenueChartData = computed(() => {
      const timeseries = chartData.value?.timeseries || [];
      return {
        labels: timeseries.map((d) => {
          const date = new Date(d.date);
          return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(date);
        }),
        datasets: [
          {
            label: t("finance.revenue"),
            data: timeseries.map((d) => d.revenue),
            borderColor: "#4F46E5",
            backgroundColor: "rgba(79, 70, 229, 0.1)",
            fill: true,
            tension: 0.4
          },
          {
            label: t("finance.profit"),
            data: timeseries.map((d) => d.profit),
            borderColor: "#10B981",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            fill: true,
            tension: 0.4
          }
        ]
      };
    });
    const revenueChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "top"
        },
        tooltip: {
          mode: "index",
          intersect: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (value) => formatCurrency(value)
          }
        }
      },
      interaction: {
        mode: "nearest",
        axis: "x",
        intersect: false
      }
    };
    const topProductsChartData = computed(() => {
      const products = summaryData.value?.topProducts || [];
      return {
        labels: products.map((p) => p.name.substring(0, 20)),
        datasets: [
          {
            label: t("finance.revenue"),
            data: products.map((p) => p.revenue),
            backgroundColor: "#4F46E5",
            borderRadius: 4
          }
        ]
      };
    });
    const topProductsChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: "y",
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          ticks: {
            callback: (value) => formatCurrency(value)
          }
        }
      }
    };
    const categoryChartData = computed(() => {
      const categories = chartData.value?.categoryDistribution || [];
      return {
        labels: categories.map((c) => c.name),
        datasets: [
          {
            data: categories.map((c) => c.revenue),
            backgroundColor: categories.map((c) => c.color || "#6B7280"),
            borderWidth: 0
          }
        ]
      };
    });
    const categoryChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "right"
        }
      }
    };
    const exportCSV = () => {
      const summary = summaryData.value?.summary;
      const products = summaryData.value?.topProducts || [];
      let csv = "Metric,Value\n";
      csv += `${t("finance.revenue")},${summary?.totalRevenue || 0}
`;
      csv += `${t("finance.gross_profit")},${summary?.grossProfit || 0}
`;
      csv += `${t("finance.costs")},${summary?.totalCost || 0}
`;
      csv += `${t("finance.taxes_collected")},${summary?.taxesCollected || 0}
`;
      csv += `${t("finance.total_sales")},${summary?.numberOfSales || 0}
`;
      csv += `${t("finance.avg_order_value")},${summary?.avgOrderValue || 0}
`;
      csv += "\n";
      csv += `${t("finance.top_products")}
`;
      csv += `${t("app.name")},${t("finance.revenue")},${t("finance.units_sold")}
`;
      products.forEach((p) => {
        csv += `"${p.name}",${p.revenue},${p.unitsSold}
`;
      });
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const link = (void 0).createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `finances_${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.csv`;
      link.click();
    };
    const exportPDF = () => {
      (void 0).print();
    };
    const formatDate = (date) => {
      return new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }).format(new Date(date));
    };
    computed(() => {
      const now = /* @__PURE__ */ new Date();
      let from;
      let to = now;
      switch (dateRange.value) {
        case "today":
          from = /* @__PURE__ */ new Date();
          from.setHours(0, 0, 0, 0);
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
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = __nuxt_component_2$1;
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiStatCard = __nuxt_component_2;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6 print:space-y-4" }, _attrs))} data-v-b5aecc2f><div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 print:hidden" data-v-b5aecc2f><div data-v-b5aecc2f><h1 class="text-2xl font-bold text-gray-900" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.title"))}</h1><p class="mt-1 text-sm text-gray-500" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.description"))}</p></div><div class="flex items-center gap-3" data-v-b5aecc2f><select class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" data-v-b5aecc2f><option value="" data-v-b5aecc2f${ssrIncludeBooleanAttr(Array.isArray(unref(sourceFilter)) ? ssrLooseContain(unref(sourceFilter), "") : ssrLooseEqual(unref(sourceFilter), "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("sales.all_types"))}</option><option value="product" data-v-b5aecc2f${ssrIncludeBooleanAttr(Array.isArray(unref(sourceFilter)) ? ssrLooseContain(unref(sourceFilter), "product") : ssrLooseEqual(unref(sourceFilter), "product")) ? " selected" : ""}>${ssrInterpolate(unref(t)("sales.product_sales"))}</option><option value="reparation" data-v-b5aecc2f${ssrIncludeBooleanAttr(Array.isArray(unref(sourceFilter)) ? ssrLooseContain(unref(sourceFilter), "reparation") : ssrLooseEqual(unref(sourceFilter), "reparation")) ? " selected" : ""}>${ssrInterpolate(unref(t)("sales.reparation_sales"))}</option></select><select class="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" data-v-b5aecc2f><option value="today" data-v-b5aecc2f${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "today") : ssrLooseEqual(unref(dateRange), "today")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.today"))}</option><option value="30d" data-v-b5aecc2f${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "30d") : ssrLooseEqual(unref(dateRange), "30d")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.last_30_days"))}</option><option value="90d" data-v-b5aecc2f${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "90d") : ssrLooseEqual(unref(dateRange), "90d")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.last_90_days"))}</option><option value="1y" data-v-b5aecc2f${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "1y") : ssrLooseEqual(unref(dateRange), "1y")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.last_year"))}</option><option value="custom" data-v-b5aecc2f${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "custom") : ssrLooseEqual(unref(dateRange), "custom")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.custom_range"))}</option></select>`);
      if (unref(dateRange) === "custom") {
        _push(`<!--[--><input${ssrRenderAttr("value", unref(customFrom))} type="date" class="px-3 py-2 border border-gray-200 rounded-lg text-sm" data-v-b5aecc2f><span class="text-gray-400" data-v-b5aecc2f>→</span><input${ssrRenderAttr("value", unref(customTo))} type="date" class="px-3 py-2 border border-gray-200 rounded-lg text-sm" data-v-b5aecc2f>`);
        _push(ssrRenderComponent(_component_UiButton, {
          size: "sm",
          onClick: applyCustomRange
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("finance.apply"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("finance.apply")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "outline",
        size: "sm",
        onClick: exportCSV
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:download",
              class: "h-4 w-4 mr-2"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("finance.export_csv"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:download",
                class: "h-4 w-4 mr-2"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("finance.export_csv")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "outline",
        size: "sm",
        onClick: exportPDF
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:file-text",
              class: "h-4 w-4 mr-2"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("finance.export_pdf"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:file-text",
                class: "h-4 w-4 mr-2"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("finance.export_pdf")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="hidden print:block" data-v-b5aecc2f><h1 class="text-xl font-bold" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.title"))}</h1><p class="text-sm text-gray-500" data-v-b5aecc2f>${ssrInterpolate(formatDate(unref(summaryData)?.period?.from || /* @__PURE__ */ new Date()))} - ${ssrInterpolate(formatDate(unref(summaryData)?.period?.to || /* @__PURE__ */ new Date()))}</p></div><div class="grid grid-cols-2 md:grid-cols-4 gap-4" data-v-b5aecc2f>`);
      _push(ssrRenderComponent(_component_UiStatCard, {
        title: unref(t)("finance.revenue"),
        value: formatCurrency(unref(summaryData)?.summary?.totalRevenue || 0),
        icon: "lucide:trending-up",
        "icon-color": "primary"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiStatCard, {
        title: unref(t)("finance.actual_income"),
        value: formatCurrency(unref(summaryData)?.summary?.actualIncome || 0),
        subtitle: unref(t)("finance.paid_only"),
        icon: "lucide:banknote",
        "icon-color": "success"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiStatCard, {
        title: unref(t)("finance.pending_receivables"),
        value: formatCurrency(unref(summaryData)?.summary?.pendingReceivables || 0),
        subtitle: unref(t)("finance.unpaid_credit"),
        icon: "lucide:clock",
        "icon-color": "warning"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiStatCard, {
        title: unref(t)("finance.total_sales"),
        value: (unref(summaryData)?.summary?.numberOfSales || 0).toString(),
        icon: "lucide:shopping-bag",
        "icon-color": "default"
      }, null, _parent));
      _push(`</div><div class="grid grid-cols-2 md:grid-cols-4 gap-4" data-v-b5aecc2f>`);
      _push(ssrRenderComponent(_component_UiStatCard, {
        title: unref(t)("finance.gross_profit"),
        value: formatCurrency(unref(summaryData)?.summary?.grossProfit || 0),
        icon: "lucide:wallet",
        "icon-color": "success"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiStatCard, {
        title: unref(t)("finance.total_expenses"),
        value: formatCurrency(unref(summaryData)?.summary?.totalExpenses || 0),
        icon: "lucide:trending-down",
        "icon-color": "error"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiStatCard, {
        title: unref(t)("finance.net_profit"),
        value: formatCurrency(unref(summaryData)?.summary?.netProfit || 0),
        class: { "ring-2 ring-green-200": (unref(summaryData)?.summary?.netProfit || 0) > 0, "ring-2 ring-red-200": (unref(summaryData)?.summary?.netProfit || 0) < 0 },
        icon: "lucide:calculator",
        "icon-color": (unref(summaryData)?.summary?.netProfit || 0) >= 0 ? "success" : "error"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiStatCard, {
        title: unref(t)("finance.taxes_collected"),
        value: formatCurrency(unref(summaryData)?.summary?.taxesCollected || 0),
        icon: "lucide:receipt",
        "icon-color": "default"
      }, null, _parent));
      _push(`</div>`);
      if ((unref(summaryData)?.summary?.numberOfReparations || 0) > 0) {
        _push(`<div class="bg-white border border-gray-200 rounded-xl p-6" data-v-b5aecc2f><div class="flex items-center gap-2 mb-4" data-v-b5aecc2f>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:wrench",
          class: "h-4 w-4 text-indigo-600"
        }, null, _parent));
        _push(`<h3 class="font-semibold text-gray-900" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.reparations_overview"))}</h3></div><div class="grid grid-cols-2 md:grid-cols-4 gap-4" data-v-b5aecc2f><div class="text-center p-4 bg-indigo-50 rounded-lg" data-v-b5aecc2f><p class="text-2xl font-bold text-indigo-600 font-mono" data-v-b5aecc2f>${ssrInterpolate(unref(summaryData)?.summary?.numberOfReparations || 0)}</p><p class="text-sm text-indigo-700" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.reparations_count"))}</p></div><div class="text-center p-4 bg-indigo-50 rounded-lg" data-v-b5aecc2f><p class="text-2xl font-bold text-indigo-600 font-mono" data-v-b5aecc2f>${ssrInterpolate(formatCurrency(unref(summaryData)?.summary?.reparationsRevenue || 0))}</p><p class="text-sm text-indigo-700" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.reparations_revenue"))}</p></div><div class="text-center p-4 bg-indigo-50 rounded-lg" data-v-b5aecc2f><p class="text-2xl font-bold text-indigo-600 font-mono" data-v-b5aecc2f>${ssrInterpolate(formatCurrency(unref(summaryData)?.summary?.reparationsCost || 0))}</p><p class="text-sm text-indigo-700" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.reparations_cost"))}</p></div><div class="${ssrRenderClass([(unref(summaryData)?.summary?.reparationsProfit || 0) >= 0 ? "bg-emerald-50" : "bg-red-50", "text-center p-4 rounded-lg"])}" data-v-b5aecc2f><p class="${ssrRenderClass([(unref(summaryData)?.summary?.reparationsProfit || 0) >= 0 ? "text-emerald-600" : "text-red-600", "text-2xl font-bold font-mono"])}" data-v-b5aecc2f>${ssrInterpolate(formatCurrency(unref(summaryData)?.summary?.reparationsProfit || 0))}</p><p class="${ssrRenderClass([(unref(summaryData)?.summary?.reparationsProfit || 0) >= 0 ? "text-emerald-700" : "text-red-700", "text-sm"])}" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.reparations_profit"))}</p></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="bg-white border border-gray-200 rounded-xl p-6" data-v-b5aecc2f><h3 class="font-semibold text-gray-900 mb-4" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.payment_status"))}</h3><div class="grid grid-cols-3 gap-4" data-v-b5aecc2f><div class="text-center p-4 bg-green-50 rounded-lg" data-v-b5aecc2f><p class="text-2xl font-bold text-green-600" data-v-b5aecc2f>${ssrInterpolate(unref(summaryData)?.salesByPaymentStatus?.paid || 0)}</p><p class="text-sm text-green-700" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.fully_paid"))}</p></div><div class="text-center p-4 bg-yellow-50 rounded-lg" data-v-b5aecc2f><p class="text-2xl font-bold text-yellow-600" data-v-b5aecc2f>${ssrInterpolate(unref(summaryData)?.salesByPaymentStatus?.partial || 0)}</p><p class="text-sm text-yellow-700" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.partial_payments"))}</p></div><div class="text-center p-4 bg-red-50 rounded-lg" data-v-b5aecc2f><p class="text-2xl font-bold text-red-600" data-v-b5aecc2f>${ssrInterpolate(unref(summaryData)?.salesByPaymentStatus?.unpaid || 0)}</p><p class="text-sm text-red-700" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.unpaid_sales"))}</p></div></div><div class="mt-4 pt-4 border-t border-gray-100 flex justify-end" data-v-b5aecc2f>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/credit",
        class: "text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("finance.view_credit_details"))} `);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:arrow-right",
              class: "h-4 w-4"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("finance.view_credit_details")) + " ", 1),
              createVNode(_component_Icon, {
                name: "lucide:arrow-right",
                class: "h-4 w-4"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-6" data-v-b5aecc2f><div class="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6" data-v-b5aecc2f><h3 class="font-semibold text-gray-900 mb-4" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.revenue_chart"))}</h3><div class="h-72" data-v-b5aecc2f>`);
      if (unref(chartData)?.timeseries?.length) {
        _push(ssrRenderComponent(unref(Line), {
          data: unref(revenueChartData),
          options: revenueChartOptions
        }, null, _parent));
      } else {
        _push(`<div class="h-full flex items-center justify-center text-gray-400" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.no_data"))}</div>`);
      }
      _push(`</div></div><div class="bg-white border border-gray-200 rounded-xl p-6" data-v-b5aecc2f><h3 class="font-semibold text-gray-900 mb-4" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.sales_by_category"))}</h3><div class="h-72" data-v-b5aecc2f>`);
      if (unref(chartData)?.categoryDistribution?.length) {
        _push(ssrRenderComponent(unref(Doughnut), {
          data: unref(categoryChartData),
          options: categoryChartOptions
        }, null, _parent));
      } else {
        _push(`<div class="h-full flex items-center justify-center text-gray-400" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.no_data"))}</div>`);
      }
      _push(`</div></div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-6" data-v-b5aecc2f><div class="bg-white border border-gray-200 rounded-xl p-6" data-v-b5aecc2f><h3 class="font-semibold text-gray-900 mb-4" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.top_products"))}</h3><div class="h-80" data-v-b5aecc2f>`);
      if (unref(summaryData)?.topProducts?.length) {
        _push(ssrRenderComponent(unref(Bar), {
          data: unref(topProductsChartData),
          options: topProductsChartOptions
        }, null, _parent));
      } else {
        _push(`<div class="h-full flex items-center justify-center text-gray-400" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.no_data"))}</div>`);
      }
      _push(`</div></div><div class="bg-white border border-gray-200 rounded-xl p-6" data-v-b5aecc2f><h3 class="font-semibold text-gray-900 mb-4" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.top_products"))}</h3><div class="overflow-x-auto" data-v-b5aecc2f><table class="w-full" data-v-b5aecc2f><thead data-v-b5aecc2f><tr class="text-left text-xs text-gray-500 uppercase border-b" data-v-b5aecc2f><th class="pb-3 font-medium" data-v-b5aecc2f>${ssrInterpolate(unref(t)("app.name"))}</th><th class="pb-3 font-medium text-right" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.revenue"))}</th><th class="pb-3 font-medium text-right" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.units_sold"))}</th><th class="pb-3 font-medium text-right" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.avg_price"))}</th></tr></thead><tbody class="divide-y divide-gray-100" data-v-b5aecc2f><!--[-->`);
      ssrRenderList(unref(summaryData)?.topProducts?.slice(0, 10), (product) => {
        _push(`<tr class="text-sm" data-v-b5aecc2f><td class="py-3 text-gray-900 font-medium" data-v-b5aecc2f>${ssrInterpolate(product.name)}</td><td class="py-3 text-right text-gray-900" data-v-b5aecc2f>${ssrInterpolate(formatCurrencyFull(product.revenue))}</td><td class="py-3 text-right text-gray-600" data-v-b5aecc2f>${ssrInterpolate(product.unitsSold)}</td><td class="py-3 text-right text-gray-600" data-v-b5aecc2f>${ssrInterpolate(formatCurrencyFull(product.avgPrice))}</td></tr>`);
      });
      _push(`<!--]--></tbody></table>`);
      if (!unref(summaryData)?.topProducts?.length) {
        _push(`<div class="py-8 text-center text-gray-400" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.no_data"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div><div class="bg-white border border-gray-200 rounded-xl p-6" data-v-b5aecc2f><h3 class="font-semibold text-gray-900 mb-4" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.recent_sales"))}</h3><div class="overflow-x-auto" data-v-b5aecc2f><table class="w-full" data-v-b5aecc2f><thead data-v-b5aecc2f><tr class="text-left text-xs text-gray-500 uppercase border-b" data-v-b5aecc2f><th class="pb-3 font-medium" data-v-b5aecc2f>${ssrInterpolate(unref(t)("sales.type"))}</th><th class="pb-3 font-medium" data-v-b5aecc2f>${ssrInterpolate(unref(t)("sales.sale_date"))}</th><th class="pb-3 font-medium" data-v-b5aecc2f>${ssrInterpolate(unref(t)("sales.customer"))}</th><th class="pb-3 font-medium text-right" data-v-b5aecc2f>${ssrInterpolate(unref(t)("sales.total"))}</th><th class="pb-3 font-medium text-right" data-v-b5aecc2f>${ssrInterpolate(unref(t)("sales.paid"))}</th><th class="pb-3 font-medium text-center" data-v-b5aecc2f>${ssrInterpolate(unref(t)("sales.payment_status"))}</th><th class="pb-3 font-medium text-center" data-v-b5aecc2f>${ssrInterpolate(unref(t)("app.status"))}</th></tr></thead><tbody class="divide-y divide-gray-100" data-v-b5aecc2f><!--[-->`);
      ssrRenderList(unref(summaryData)?.recentSales, (sale) => {
        _push(`<tr class="text-sm hover:bg-gray-50 cursor-pointer" data-v-b5aecc2f><td class="py-3" data-v-b5aecc2f>`);
        if (sale.sourceType === "reparation") {
          _push(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800" data-v-b5aecc2f>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:wrench",
            class: "h-3 w-3"
          }, null, _parent));
          _push(` ${ssrInterpolate(unref(t)("sales.reparation"))}</span>`);
        } else {
          _push(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700" data-v-b5aecc2f>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:package",
            class: "h-3 w-3"
          }, null, _parent));
          _push(` ${ssrInterpolate(unref(t)("sales.product"))}</span>`);
        }
        _push(`</td><td class="py-3 text-gray-900" data-v-b5aecc2f>${ssrInterpolate(formatDate(sale.createdAt))}</td><td class="py-3 text-gray-600" data-v-b5aecc2f>${ssrInterpolate(sale.customerName || sale.supplierName || "-")}</td><td class="py-3 text-right text-gray-900 font-medium" data-v-b5aecc2f>${ssrInterpolate(formatCurrencyFull(sale.totalAmount))}</td><td class="py-3 text-right text-gray-600" data-v-b5aecc2f>${ssrInterpolate(formatCurrencyFull(sale.paidAmount || 0))}</td><td class="py-3 text-center" data-v-b5aecc2f><span class="${ssrRenderClass([{
          "bg-green-100 text-green-800": sale.paymentStatus === "paid",
          "bg-yellow-100 text-yellow-800": sale.paymentStatus === "partial",
          "bg-red-100 text-red-800": sale.paymentStatus === "unpaid"
        }, "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"])}" data-v-b5aecc2f>${ssrInterpolate(sale.paymentStatus === "paid" ? unref(t)("sales.paid") : sale.paymentStatus === "partial" ? unref(t)("sales.partial") : unref(t)("sales.unpaid"))}</span></td><td class="py-3 text-center" data-v-b5aecc2f><span class="${ssrRenderClass([{
          "bg-green-100 text-green-800": sale.status === "confirmed",
          "bg-yellow-100 text-yellow-800": sale.status === "draft",
          "bg-red-100 text-red-800": sale.status === "cancelled"
        }, "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"])}" data-v-b5aecc2f>${ssrInterpolate(unref(t)(`sales.${sale.status}`))}</span></td></tr>`);
      });
      _push(`<!--]--></tbody></table>`);
      if (!unref(summaryData)?.recentSales?.length) {
        _push(`<div class="py-8 text-center text-gray-400" data-v-b5aecc2f>${ssrInterpolate(unref(t)("finance.no_data"))}</div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/finance/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b5aecc2f"]]);

export { index as default };
//# sourceMappingURL=index-CNQvEvmB.mjs.map

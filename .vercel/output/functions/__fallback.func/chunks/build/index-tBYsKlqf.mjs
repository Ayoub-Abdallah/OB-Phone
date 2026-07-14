import { a as useI18n, e as useFetch, g as useSettings, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, computed, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrRenderStyle } from 'vue/server-renderer';
import { Line, Doughnut } from 'vue-chartjs';
import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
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
  __name: "StockMovementsChart",
  __ssrInlineRender: true,
  props: {
    labels: {},
    stockIn: {},
    stockOut: {}
  },
  setup(__props) {
    const props = __props;
    const chartData = computed(() => ({
      labels: props.labels,
      datasets: [
        {
          label: "Stock In",
          data: props.stockIn,
          borderColor: "#10B981",
          backgroundColor: "rgba(16, 185, 129, 0.1)",
          fill: true,
          tension: 0.3,
          pointRadius: 3,
          pointHoverRadius: 5
        },
        {
          label: "Stock Out",
          data: props.stockOut,
          borderColor: "#EF4444",
          backgroundColor: "rgba(239, 68, 68, 0.1)",
          fill: true,
          tension: 0.3,
          pointRadius: 3,
          pointHoverRadius: 5
        }
      ]
    }));
    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: "index"
      },
      plugins: {
        legend: {
          display: true,
          position: "top",
          align: "end",
          labels: {
            boxWidth: 8,
            boxHeight: 8,
            usePointStyle: true,
            pointStyle: "circle",
            padding: 16,
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${context.parsed.y} units`
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: {
              size: 11
            }
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: "rgba(0, 0, 0, 0.05)"
          },
          ticks: {
            font: {
              size: 11
            },
            stepSize: 1
          }
        }
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "h-64" }, _attrs))}>`);
      _push(ssrRenderComponent(unref(Line), {
        data: unref(chartData),
        options: chartOptions
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/charts/StockMovementsChart.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_1 = Object.assign(_sfc_main$2, { __name: "ChartsStockMovementsChart" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "CategoryDistributionChart",
  __ssrInlineRender: true,
  props: {
    data: {}
  },
  setup(__props) {
    const props = __props;
    const defaultColors = [
      "#3B82F6",
      "#10B981",
      "#F59E0B",
      "#EF4444",
      "#8B5CF6",
      "#EC4899",
      "#06B6D4",
      "#84CC16"
    ];
    const chartData = computed(() => ({
      labels: props.data.map((d) => d.categoryName || "Uncategorized"),
      datasets: [
        {
          data: props.data.map((d) => d.count),
          backgroundColor: props.data.map(
            (d, i) => d.categoryColor || defaultColors[i % defaultColors.length]
          ),
          borderWidth: 0,
          hoverOffset: 4
        }
      ]
    }));
    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "65%",
      plugins: {
        legend: {
          display: true,
          position: "right",
          labels: {
            boxWidth: 12,
            boxHeight: 12,
            padding: 12,
            usePointStyle: true,
            pointStyle: "circle",
            font: {
              size: 12
            },
            generateLabels: (chart) => {
              const datasets = chart.data.datasets;
              const dataset = datasets[0];
              if (!dataset) return [];
              const bgColors = dataset.backgroundColor;
              return (chart.data.labels ?? []).map((label, i) => ({
                text: `${label} (${dataset.data[i] ?? 0})`,
                fillStyle: bgColors[i] ?? "#6B7280",
                strokeStyle: bgColors[i] ?? "#6B7280",
                hidden: false,
                index: i,
                pointStyle: "circle"
              }));
            }
          }
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const total = context.dataset.data.reduce(
                (a, b) => a + b,
                0
              );
              const percentage = (context.parsed / total * 100).toFixed(1);
              return `${context.label}: ${context.parsed} products (${percentage}%)`;
            }
          }
        }
      }
    };
    const totalProducts = computed(
      () => props.data.reduce((sum, d) => sum + d.count, 0)
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative h-56" }, _attrs))}>`);
      _push(ssrRenderComponent(unref(Doughnut), {
        data: unref(chartData),
        options: chartOptions
      }, null, _parent));
      _push(`<div class="absolute inset-0 flex items-center justify-center pointer-events-none" style="${ssrRenderStyle({ "left": "-25%" })}"><div class="text-center"><p class="text-2xl font-bold text-gray-900">${ssrInterpolate(unref(totalProducts))}</p><p class="text-xs text-gray-500">Products</p></div></div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/charts/CategoryDistributionChart.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main$1, { __name: "ChartsCategoryDistributionChart" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const { data: stats, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/dashboard/stats", "$VDG7u31OJo")), __temp = await __temp, __restore(), __temp);
    const { data: chartData, pending: chartsPending } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/dashboard/charts",
      "$Qhp90TevxX"
    )), __temp = await __temp, __restore(), __temp);
    const { settings } = useSettings();
    function formatCurrency(value) {
      return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: settings.value?.currency || "EUR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(value);
    }
    function formatDate(date) {
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(date));
    }
    const ui = {
      card: "bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden flex flex-col h-full",
      cardHeader: "px-4 py-3 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between",
      cardTitle: "text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2",
      cardBody: "p-4 flex-1"
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_ChartsStockMovementsChart = __nuxt_component_1;
      const _component_ChartsCategoryDistributionChart = __nuxt_component_2;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-end justify-between"><div><h1 class="text-2xl font-semibold tracking-tight text-gray-900">${ssrInterpolate(unref(t)("dashboard.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("dashboard.welcome"))}</p></div><div class="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-md shadow-sm">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:calendar",
        class: "h-4 w-4 text-gray-400"
      }, null, _parent));
      _push(`<span class="text-xs font-medium text-gray-700">${ssrInterpolate(unref(t)("finance.last_30_days"))}</span></div></div><div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><div class="p-5 rounded-lg border border-gray-200 bg-white shadow-sm hover:border-gray-300 transition-colors"><div class="flex justify-between items-start"><p class="text-xs font-medium text-gray-500 uppercase tracking-wide">${ssrInterpolate(unref(t)("dashboard.total_products"))}</p>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:package",
        class: "h-4 w-4 text-gray-400"
      }, null, _parent));
      _push(`</div><div class="mt-2 flex items-baseline gap-2"><span class="text-2xl font-bold text-gray-900 font-mono">${ssrInterpolate(unref(stats)?.totalProducts ?? 0)}</span></div></div><div class="${ssrRenderClass([
        (unref(stats)?.lowStockCount ?? 0) > 0 ? "bg-amber-50/30 border-amber-200" : "bg-white border-gray-200",
        "p-5 rounded-lg border shadow-sm transition-colors"
      ])}"><div class="flex justify-between items-start"><p class="${ssrRenderClass([
        (unref(stats)?.lowStockCount ?? 0) > 0 ? "text-amber-700" : "text-gray-500",
        "text-xs font-bold uppercase tracking-wide"
      ])}">${ssrInterpolate(unref(t)("dashboard.low_stock_items"))}</p>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:alert-triangle",
        class: [
          "h-4 w-4",
          (unref(stats)?.lowStockCount ?? 0) > 0 ? "text-amber-600" : "text-gray-400"
        ]
      }, null, _parent));
      _push(`</div><div class="mt-2 flex items-baseline gap-2"><span class="${ssrRenderClass([
        (unref(stats)?.lowStockCount ?? 0) > 0 ? "text-amber-700" : "text-gray-900",
        "text-2xl font-bold font-mono"
      ])}">${ssrInterpolate(unref(stats)?.lowStockCount ?? 0)}</span>`);
      if ((unref(stats)?.lowStockCount ?? 0) > 0) {
        _push(`<span class="text-xs font-medium text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded">${ssrInterpolate(unref(t)("stock.low_stock_alert"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="p-5 rounded-lg border border-gray-200 bg-white shadow-sm hover:border-gray-300 transition-colors"><div class="flex justify-between items-start"><p class="text-xs font-medium text-gray-500 uppercase tracking-wide">${ssrInterpolate(unref(t)("dashboard.total_revenue"))}</p>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:trending-up",
        class: "h-4 w-4 text-indigo-500"
      }, null, _parent));
      _push(`</div><div class="mt-2"><span class="text-2xl font-bold text-gray-900 font-mono">${ssrInterpolate(formatCurrency(unref(stats)?.totalRevenue ?? 0))}</span><div class="mt-1 flex items-center gap-3 text-[11px]"><span class="text-gray-500">${ssrInterpolate(unref(t)("dashboard.products_label"))}: ${ssrInterpolate(formatCurrency(unref(stats)?.salesRevenue ?? 0))}</span><span class="text-indigo-500">${ssrInterpolate(unref(t)("dashboard.reparations_label"))}: ${ssrInterpolate(formatCurrency(unref(stats)?.reparationRevenue ?? 0))}</span></div></div></div><div class="${ssrRenderClass([{
        "border-emerald-200 bg-emerald-50/30": (unref(stats)?.totalProfit ?? 0) > 0,
        "border-red-200 bg-red-50/30": (unref(stats)?.totalProfit ?? 0) < 0
      }, "p-5 rounded-lg border border-gray-200 bg-white shadow-sm hover:border-gray-300 transition-colors"])}"><div class="flex justify-between items-start"><p class="text-xs font-medium text-gray-500 uppercase tracking-wide">${ssrInterpolate(unref(t)("dashboard.total_profit"))}</p>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:wallet",
        class: ["h-4 w-4", (unref(stats)?.totalProfit ?? 0) >= 0 ? "text-emerald-500" : "text-red-500"]
      }, null, _parent));
      _push(`</div><div class="mt-2"><span class="${ssrRenderClass([(unref(stats)?.totalProfit ?? 0) >= 0 ? "text-emerald-700" : "text-red-700", "text-2xl font-bold font-mono"])}">${ssrInterpolate(formatCurrency(unref(stats)?.totalProfit ?? 0))}</span><div class="mt-1 flex items-center gap-3 text-[11px]"><span class="text-gray-500">${ssrInterpolate(unref(t)("dashboard.products_label"))}: ${ssrInterpolate(formatCurrency(unref(stats)?.salesProfit ?? 0))}</span><span class="text-indigo-500">${ssrInterpolate(unref(t)("dashboard.reparations_label"))}: ${ssrInterpolate(formatCurrency(unref(stats)?.reparationProfit ?? 0))}</span></div></div></div></div><div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><div class="p-5 rounded-lg border border-gray-200 bg-white shadow-sm hover:border-gray-300 transition-colors"><div class="flex justify-between items-start"><p class="text-xs font-medium text-gray-500 uppercase tracking-wide">${ssrInterpolate(unref(t)("dashboard.total_suppliers"))}</p>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:truck",
        class: "h-4 w-4 text-gray-400"
      }, null, _parent));
      _push(`</div><div class="mt-2"><span class="text-2xl font-bold text-gray-900 font-mono">${ssrInterpolate(unref(stats)?.totalSuppliers ?? 0)}</span></div></div><div class="p-5 rounded-lg border border-gray-200 bg-white shadow-sm hover:border-gray-300 transition-colors"><div class="flex justify-between items-start"><p class="text-xs font-medium text-gray-500 uppercase tracking-wide">${ssrInterpolate(unref(t)("dashboard.active_reparations"))}</p>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:wrench",
        class: "h-4 w-4 text-blue-500"
      }, null, _parent));
      _push(`</div><div class="mt-2 flex items-baseline gap-2"><span class="text-2xl font-bold text-gray-900 font-mono">${ssrInterpolate(unref(stats)?.activeReparations ?? 0)}</span>`);
      if ((unref(stats)?.activeReparations ?? 0) > 0) {
        _push(`<span class="text-xs font-medium text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded">${ssrInterpolate(unref(t)("dashboard.in_progress"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="p-5 rounded-lg border border-gray-200 bg-white shadow-sm hover:border-gray-300 transition-colors"><div class="flex justify-between items-start"><p class="text-xs font-medium text-gray-500 uppercase tracking-wide">${ssrInterpolate(unref(t)("dashboard.completed_reparations"))}</p>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:check-circle",
        class: "h-4 w-4 text-emerald-500"
      }, null, _parent));
      _push(`</div><div class="mt-2"><span class="text-2xl font-bold text-gray-900 font-mono">${ssrInterpolate(unref(stats)?.completedReparations ?? 0)}</span></div></div><div class="p-5 rounded-lg border border-gray-200 bg-white shadow-sm hover:border-gray-300 transition-colors"><div class="flex justify-between items-start"><p class="text-xs font-medium text-gray-500 uppercase tracking-wide">${ssrInterpolate(unref(t)("dashboard.reparation_revenue"))}</p>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:banknote",
        class: "h-4 w-4 text-indigo-500"
      }, null, _parent));
      _push(`</div><div class="mt-2"><span class="text-2xl font-bold text-gray-900 font-mono">${ssrInterpolate(formatCurrency(unref(stats)?.reparationRevenue ?? 0))}</span></div></div></div><div class="grid gap-4 lg:grid-cols-3"><div class="${ssrRenderClass([ui.card, "lg:col-span-2"])}"><div class="${ssrRenderClass(ui.cardHeader)}"><div class="${ssrRenderClass(ui.cardTitle)}">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:activity",
        class: "h-3.5 w-3.5 text-gray-500"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(unref(t)("dashboard.stock_overview"))}</span></div><div class="flex items-center gap-3 text-xs"><div class="flex items-center gap-1.5"><div class="w-2 h-2 rounded-full bg-emerald-500"></div><span class="text-gray-600">${ssrInterpolate(unref(t)("movements.type_in"))}</span></div><div class="flex items-center gap-1.5"><div class="w-2 h-2 rounded-full bg-red-500"></div><span class="text-gray-600">${ssrInterpolate(unref(t)("movements.type_out"))}</span></div></div></div><div class="${ssrRenderClass(ui.cardBody)}">`);
      if (unref(chartsPending)) {
        _push(`<div class="flex h-64 items-center justify-center">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-6 w-6 animate-spin text-gray-300"
        }, null, _parent));
        _push(`</div>`);
      } else if (unref(chartData)?.movementsChart) {
        _push(ssrRenderComponent(_component_ChartsStockMovementsChart, {
          labels: unref(chartData).movementsChart.labels,
          "stock-in": unref(chartData).movementsChart.stockIn,
          "stock-out": unref(chartData).movementsChart.stockOut,
          height: "280"
        }, null, _parent));
      } else {
        _push(`<div class="h-64 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-100 rounded-lg">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:bar-chart-2",
          class: "h-8 w-8 mb-2 opacity-20"
        }, null, _parent));
        _push(`<span class="text-xs">${ssrInterpolate(unref(t)("finance.no_data"))}</span></div>`);
      }
      _push(`</div></div><div class="${ssrRenderClass(ui.card)}"><div class="${ssrRenderClass(ui.cardHeader)}"><div class="${ssrRenderClass(ui.cardTitle)}">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:pie-chart",
        class: "h-3.5 w-3.5 text-gray-500"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(unref(t)("finance.sales_by_category"))}</span></div></div><div class="${ssrRenderClass(ui.cardBody)}">`);
      if (unref(chartsPending)) {
        _push(`<div class="flex h-64 items-center justify-center"><div class="skeleton h-32 w-32 rounded-full"></div></div>`);
      } else if (unref(chartData)?.productsByCategory?.length) {
        _push(ssrRenderComponent(_component_ChartsCategoryDistributionChart, {
          data: unref(chartData).productsByCategory
        }, null, _parent));
      } else {
        _push(`<div class="h-full flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-100 rounded-lg"><span class="text-xs">${ssrInterpolate(unref(t)("categories.no_categories"))}</span></div>`);
      }
      _push(`</div></div></div><div class="grid gap-4 lg:grid-cols-2"><div class="${ssrRenderClass(ui.card)}"><div class="${ssrRenderClass(ui.cardHeader)}"><div class="${ssrRenderClass(ui.cardTitle)}">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:alert-circle",
        class: "h-3.5 w-3.5 text-amber-600"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(unref(t)("dashboard.low_stock_items"))}</span></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/products?filter=low-stock",
        class: "text-xs font-medium text-gray-500 hover:text-gray-900 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("app.all"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("app.all")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="divide-y divide-gray-100">`);
      if (unref(pending)) {
        _push(`<div class="p-4 space-y-3"><!--[-->`);
        ssrRenderList(3, (i) => {
          _push(`<div class="skeleton h-8 w-full rounded"></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (unref(stats)?.lowStockProducts?.length) {
        _push(`<!--[-->`);
        ssrRenderList(unref(stats).lowStockProducts, (product) => {
          _push(`<div class="flex items-center justify-between px-4 py-3 hover:bg-gray-50/50 transition-colors group"><div class="min-w-0"><p class="text-sm font-medium text-gray-900 truncate">${ssrInterpolate(product.name)}</p><p class="text-[11px] text-gray-500 font-mono">${ssrInterpolate(product.sku || "NO-SKU")}</p></div><div class="text-right flex items-center gap-3"><div class="flex flex-col items-end"><span class="text-sm font-bold font-mono text-red-600">${ssrInterpolate(product.stockQuantity)}</span><span class="text-[10px] text-gray-400">Min: ${ssrInterpolate(product.stockMin)}</span></div><button class="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-gray-900 rounded-md">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:arrow-right",
            class: "h-3 w-3"
          }, null, _parent));
          _push(`</button></div></div>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<div class="p-8 text-center"><div class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-50 mb-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:check",
          class: "h-4 w-4 text-green-600"
        }, null, _parent));
        _push(`</div><p class="text-sm font-medium text-gray-900">${ssrInterpolate(unref(t)("stock.operation_success"))}</p><p class="text-xs text-gray-500">${ssrInterpolate(unref(t)("products.no_products_description"))}</p></div>`);
      }
      _push(`</div></div><div class="${ssrRenderClass(ui.card)}"><div class="${ssrRenderClass(ui.cardHeader)}"><div class="${ssrRenderClass(ui.cardTitle)}">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:history",
        class: "h-3.5 w-3.5 text-gray-500"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(unref(t)("dashboard.recent_movements"))}</span></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/movements",
        class: "text-xs font-medium text-gray-500 hover:text-gray-900 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("app.all"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("app.all")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="divide-y divide-gray-100">`);
      if (unref(pending)) {
        _push(`<div class="p-4 space-y-3"><!--[-->`);
        ssrRenderList(3, (i) => {
          _push(`<div class="skeleton h-8 w-full rounded"></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (unref(stats)?.recentMovements?.length) {
        _push(`<!--[-->`);
        ssrRenderList(unref(stats).recentMovements, (movement) => {
          _push(`<div class="flex items-center justify-between px-4 py-3 hover:bg-gray-50/50 transition-colors"><div class="flex items-center gap-3 min-w-0"><div class="${ssrRenderClass([
            movement.type === "in" ? "bg-emerald-50 border-emerald-100 text-emerald-600" : "bg-white border-gray-200 text-gray-400",
            "flex-shrink-0 w-6 h-6 rounded flex items-center justify-center border"
          ])}">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: movement.type === "in" ? "lucide:plus" : "lucide:minus",
            class: "h-3 w-3"
          }, null, _parent));
          _push(`</div><div class="min-w-0"><p class="text-sm font-medium text-gray-900 truncate">${ssrInterpolate(movement.product?.name)}</p><p class="text-[11px] text-gray-400">${ssrInterpolate(formatDate(movement.createdAt))}</p></div></div><div class="text-right"><span class="${ssrRenderClass([
            movement.type === "in" ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-700",
            "font-mono text-xs font-bold px-2 py-1 rounded-md"
          ])}">${ssrInterpolate(movement.type === "in" ? "+" : "-")}${ssrInterpolate(Math.abs(movement.quantity))}</span></div></div>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<div class="p-8 text-center text-gray-500"><p class="text-sm">${ssrInterpolate(unref(t)("movements.no_movements"))}</p></div>`);
      }
      _push(`</div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-tBYsKlqf.mjs.map

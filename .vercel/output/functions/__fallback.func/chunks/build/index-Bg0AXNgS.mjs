import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { _ as __nuxt_component_2$1 } from './DataTable-BMq6H2RQ.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { defineComponent, ref, computed, withAsyncContext, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, createBlock, createCommentVNode, openBlock, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderClass } from 'vue/server-renderer';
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
    const dateRange = ref("30d");
    const customFrom = ref("");
    const customTo = ref("");
    const searchQuery = ref("");
    const statusFilter = ref("all");
    const dateParams = computed(() => {
      const now = /* @__PURE__ */ new Date();
      let from;
      let to;
      switch (dateRange.value) {
        case "today":
          from = /* @__PURE__ */ new Date();
          from.setHours(0, 0, 0, 0);
          to = /* @__PURE__ */ new Date();
          to.setHours(23, 59, 59, 999);
          break;
        case "30d":
          from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
          to = now;
          break;
        case "90d":
          from = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1e3);
          to = now;
          break;
        case "1y":
          from = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1e3);
          to = now;
          break;
        case "custom":
          from = customFrom.value ? new Date(customFrom.value) : new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
          to = customTo.value ? new Date(customTo.value) : now;
          break;
        default:
          from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
          to = now;
      }
      const pad = (n) => n.toString().padStart(2, "0");
      const toLocalDateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      return {
        startDate: toLocalDateStr(from),
        endDate: toLocalDateStr(to)
      };
    });
    const { data: reparations, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(() => {
      const params = new URLSearchParams();
      params.append("startDate", dateParams.value.startDate);
      params.append("endDate", dateParams.value.endDate);
      if (searchQuery.value.trim()) {
        params.append("search", searchQuery.value.trim());
      }
      if (statusFilter.value && statusFilter.value !== "all") {
        params.append("status", statusFilter.value);
      }
      return `/api/reparations?${params.toString()}`;
    }, "$eLVCtXfz98")), __temp = await __temp, __restore(), __temp);
    watch([searchQuery, statusFilter, dateRange, customFrom, customTo], () => {
      refresh();
    });
    const { data: settings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", "$lUcdNo74nn")), __temp = await __temp, __restore(), __temp);
    const currency = computed(() => settings.value?.currency || "DZD");
    async function deleteReparation(id) {
      if (!confirm(t("reparations.messages.confirm_delete"))) return;
      try {
        await $fetch(`/api/reparations/${id}`, { method: "DELETE" });
        toast.add({
          title: t("app.success"),
          description: t("reparations.messages.deleted"),
          type: "success"
        });
        await refresh();
      } catch (error) {
        toast.add({
          title: t("errors.server_error"),
          description: error.data?.message || error.message,
          type: "error"
        });
      }
    }
    const formatCurrency = (value) => {
      return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: currency.value
      }).format(value);
    };
    const formatDate = (date) => {
      return new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(date));
    };
    const columns = [
      { key: "id", label: "ID", width: "w-1/12" },
      { key: "customer", label: t("reparations.fields.customer"), width: "w-1/6" },
      { key: "issue", label: t("reparations.fields.reported_issue"), width: "w-1/4" },
      { key: "status", label: t("app.status"), width: "w-1/12", align: "center" },
      { key: "costs", label: t("reparations.fields.total_cost"), width: "w-1/12", align: "right" },
      { key: "price", label: t("reparations.fields.price"), width: "w-1/12", align: "right" },
      { key: "date", label: t("reparations.fields.received_date"), width: "w-1/6" },
      { key: "actions", label: "", width: "w-1/12", align: "center" }
    ];
    const getStatusColor = (status) => {
      switch (status) {
        case "draft":
          return "bg-gray-200 text-gray-700";
        case "completed":
          return "bg-green-100 text-green-800";
        case "in_progress":
          return "bg-blue-100 text-blue-800";
        case "diagnosed":
          return "bg-purple-100 text-purple-800";
        case "received":
          return "bg-yellow-100 text-yellow-800";
        case "returned":
          return "bg-gray-100 text-gray-800";
        case "cancelled":
          return "bg-red-100 text-red-800";
        default:
          return "bg-gray-100 text-gray-800";
      }
    };
    const getPaymentColor = (status) => {
      switch (status) {
        case "paid":
          return "bg-green-100 text-green-800";
        case "partial":
          return "bg-yellow-100 text-yellow-800";
        case "unpaid":
          return "bg-red-100 text-red-800";
        default:
          return "bg-gray-100 text-gray-800";
      }
    };
    const stats = computed(() => {
      const items = reparations.value || [];
      return {
        total: items.length,
        drafts: items.filter((r) => r.status === "draft").length,
        active: items.filter((r) => ["received", "diagnosed", "in_progress"].includes(r.status)).length,
        completed: items.filter((r) => ["completed", "returned"].includes(r.status)).length,
        revenue: items.filter((r) => r.status !== "draft" && r.status !== "cancelled").reduce((sum, r) => sum + (r.paidAmount || 0), 0),
        totalValue: items.filter((r) => r.status !== "draft" && r.status !== "cancelled").reduce((sum, r) => sum + (r.price || 0), 0),
        unpaid: items.filter((r) => r.status !== "draft" && r.status !== "cancelled").reduce((sum, r) => sum + Math.max(0, (r.price || 0) - (r.paidAmount || 0)), 0)
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiButton = __nuxt_component_2;
      const _component_UiDataTable = __nuxt_component_2$1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="bg-white rounded-lg border border-gray-200 p-4"><div class="flex flex-wrap items-center gap-3"><div class="flex-1 min-w-[250px]"><div class="relative">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:search",
        class: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
      }, null, _parent));
      _push(`<input${ssrRenderAttr("value", unref(searchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("reparations.filters.search_placeholder"))} class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"></div></div><div class="w-[180px]"><select class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"><option value="all"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "all") : ssrLooseEqual(unref(statusFilter), "all")) ? " selected" : ""}>${ssrInterpolate(unref(t)("reparations.filters.all_statuses"))}</option><option value="draft"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "draft") : ssrLooseEqual(unref(statusFilter), "draft")) ? " selected" : ""}>${ssrInterpolate(unref(t)("reparations.status.draft"))}</option><option value="received"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "received") : ssrLooseEqual(unref(statusFilter), "received")) ? " selected" : ""}>${ssrInterpolate(unref(t)("reparations.status.received"))}</option><option value="diagnosed"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "diagnosed") : ssrLooseEqual(unref(statusFilter), "diagnosed")) ? " selected" : ""}>${ssrInterpolate(unref(t)("reparations.status.diagnosed"))}</option><option value="in_progress"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "in_progress") : ssrLooseEqual(unref(statusFilter), "in_progress")) ? " selected" : ""}>${ssrInterpolate(unref(t)("reparations.status.in_progress"))}</option><option value="completed"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "completed") : ssrLooseEqual(unref(statusFilter), "completed")) ? " selected" : ""}>${ssrInterpolate(unref(t)("reparations.status.completed"))}</option><option value="returned"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "returned") : ssrLooseEqual(unref(statusFilter), "returned")) ? " selected" : ""}>${ssrInterpolate(unref(t)("reparations.status.returned"))}</option><option value="cancelled"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "cancelled") : ssrLooseEqual(unref(statusFilter), "cancelled")) ? " selected" : ""}>${ssrInterpolate(unref(t)("reparations.status.cancelled"))}</option></select></div><div class="w-[150px]"><select class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"><option value="today"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "today") : ssrLooseEqual(unref(dateRange), "today")) ? " selected" : ""}>${ssrInterpolate(unref(t)("filters.today"))}</option><option value="30d"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "30d") : ssrLooseEqual(unref(dateRange), "30d")) ? " selected" : ""}>${ssrInterpolate(unref(t)("filters.30_days"))}</option><option value="90d"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "90d") : ssrLooseEqual(unref(dateRange), "90d")) ? " selected" : ""}>${ssrInterpolate(unref(t)("filters.90_days"))}</option><option value="1y"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "1y") : ssrLooseEqual(unref(dateRange), "1y")) ? " selected" : ""}>${ssrInterpolate(unref(t)("filters.1_year"))}</option><option value="custom"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "custom") : ssrLooseEqual(unref(dateRange), "custom")) ? " selected" : ""}>${ssrInterpolate(unref(t)("filters.custom"))}</option></select></div>`);
      if (unref(dateRange) === "custom") {
        _push(`<!--[--><input${ssrRenderAttr("value", unref(customFrom))} type="date" class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"><span class="text-sm text-gray-500">${ssrInterpolate(unref(t)("app.to"))}</span><input${ssrRenderAttr("value", unref(customTo))} type="date" class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-gray-900">${ssrInterpolate(unref(t)("reparations.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("reparations.description"))}</p></div><div class="flex items-center gap-3">`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "primary",
        onClick: ($event) => _ctx.$router.push("/admin/reparations/new")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:plus",
              class: "h-4 w-4 mr-2"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("reparations.create"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:plus",
                class: "h-4 w-4 mr-2"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("reparations.create")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="flex gap-3 flex-wrap"><div class="flex items-center gap-2 rounded border border-gray-200 bg-white px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:clipboard-list",
        class: "h-3.5 w-3.5 text-gray-400"
      }, null, _parent));
      _push(`<span class="text-xs text-gray-600">${ssrInterpolate(unref(t)("reparations.summary.total_reparations"))}: <strong>${ssrInterpolate(unref(stats).total)}</strong></span></div>`);
      if (unref(stats).drafts > 0) {
        _push(`<div class="flex items-center gap-2 rounded border border-amber-200 bg-amber-50 px-3 py-1.5">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:file-edit",
          class: "h-3.5 w-3.5 text-amber-500"
        }, null, _parent));
        _push(`<span class="text-xs text-amber-700">${ssrInterpolate(unref(t)("reparations.summary.drafts"))}: <strong>${ssrInterpolate(unref(stats).drafts)}</strong></span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex items-center gap-2 rounded border border-blue-200 bg-blue-50 px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:wrench",
        class: "h-3.5 w-3.5 text-blue-500"
      }, null, _parent));
      _push(`<span class="text-xs text-blue-700">${ssrInterpolate(unref(t)("reparations.summary.active_repairs"))}: <strong>${ssrInterpolate(unref(stats).active)}</strong></span></div><div class="flex items-center gap-2 rounded border border-green-200 bg-green-50 px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:check-circle",
        class: "h-3.5 w-3.5 text-green-500"
      }, null, _parent));
      _push(`<span class="text-xs text-green-700">${ssrInterpolate(unref(t)("reparations.summary.completed"))}: <strong>${ssrInterpolate(unref(stats).completed)}</strong></span></div><div class="flex items-center gap-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:banknote",
        class: "h-3.5 w-3.5 text-emerald-500"
      }, null, _parent));
      _push(`<span class="text-xs text-emerald-700">${ssrInterpolate(unref(t)("reparations.summary.total_value"))}: <strong>${ssrInterpolate(formatCurrency(unref(stats).totalValue))}</strong></span></div><div class="flex items-center gap-2 rounded border border-green-200 bg-green-50 px-3 py-1.5">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:circle-dollar-sign",
        class: "h-3.5 w-3.5 text-green-500"
      }, null, _parent));
      _push(`<span class="text-xs text-green-700">${ssrInterpolate(unref(t)("reparations.summary.collected"))}: <strong>${ssrInterpolate(formatCurrency(unref(stats).revenue))}</strong></span></div>`);
      if (unref(stats).unpaid > 0) {
        _push(`<div class="flex items-center gap-2 rounded border border-red-200 bg-red-50 px-3 py-1.5">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:alert-circle",
          class: "h-3.5 w-3.5 text-red-500"
        }, null, _parent));
        _push(`<span class="text-xs text-red-700">${ssrInterpolate(unref(t)("reparations.summary.outstanding"))}: <strong>${ssrInterpolate(formatCurrency(unref(stats).unpaid))}</strong></span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UiDataTable, {
        columns,
        data: unref(reparations) || [],
        loading: unref(pending),
        "empty-title": unref(t)("reparations.no_reparations"),
        "empty-description": unref(t)("reparations.no_reparations_description"),
        "empty-icon": "lucide:wrench",
        hoverable: ""
      }, {
        id: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: `/admin/reparations/${item.id}`,
              class: "text-indigo-600 hover:text-indigo-800 font-mono text-sm"
            }, {
              default: withCtx((_, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(item.id)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.id), 1)
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_NuxtLink, {
                to: `/admin/reparations/${item.id}`,
                class: "text-indigo-600 hover:text-indigo-800 font-mono text-sm"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(item.id), 1)
                ]),
                _: 2
              }, 1032, ["to"])
            ];
          }
        }),
        customer: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="text-sm"${_scopeId}>`);
            if (item.customer) {
              _push2(`<div class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(item.customer.name)}</div>`);
            } else {
              _push2(`<div class="text-gray-400 italic"${_scopeId}>${ssrInterpolate(unref(t)("app.none"))}</div>`);
            }
            if (item.customer?.phone) {
              _push2(`<div class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(item.customer.phone)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "text-sm" }, [
                item.customer ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "font-medium text-gray-900"
                }, toDisplayString(item.customer.name), 1)) : (openBlock(), createBlock("div", {
                  key: 1,
                  class: "text-gray-400 italic"
                }, toDisplayString(unref(t)("app.none")), 1)),
                item.customer?.phone ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: "text-xs text-gray-500"
                }, toDisplayString(item.customer.phone), 1)) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        issue: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="text-sm text-gray-900"${_scopeId}>${ssrInterpolate(item.reportedIssue || "-")}</div>`);
          } else {
            return [
              createVNode("div", { class: "text-sm text-gray-900" }, toDisplayString(item.reportedIssue || "-"), 1)
            ];
          }
        }),
        status: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="${ssrRenderClass(["inline-flex items-center px-2 py-1 rounded-full text-xs font-medium", getStatusColor(item.status)])}"${_scopeId}>${ssrInterpolate(unref(t)(`reparations.status.${item.status}`))}</span>`);
          } else {
            return [
              createVNode("span", {
                class: ["inline-flex items-center px-2 py-1 rounded-full text-xs font-medium", getStatusColor(item.status)]
              }, toDisplayString(unref(t)(`reparations.status.${item.status}`)), 3)
            ];
          }
        }),
        costs: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="text-sm text-right"${_scopeId}><div class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(formatCurrency(item.totalCost || 0))}</div><div class="text-xs text-gray-500"${_scopeId}><span class="${ssrRenderClass(["inline-flex items-center px-1.5 py-0.5 rounded text-xs", getPaymentColor(item.paymentStatus)])}"${_scopeId}>${ssrInterpolate(unref(t)(`reparations.payment.${item.paymentStatus}`))}</span></div></div>`);
          } else {
            return [
              createVNode("div", { class: "text-sm text-right" }, [
                createVNode("div", { class: "font-medium text-gray-900" }, toDisplayString(formatCurrency(item.totalCost || 0)), 1),
                createVNode("div", { class: "text-xs text-gray-500" }, [
                  createVNode("span", {
                    class: ["inline-flex items-center px-1.5 py-0.5 rounded text-xs", getPaymentColor(item.paymentStatus)]
                  }, toDisplayString(unref(t)(`reparations.payment.${item.paymentStatus}`)), 3)
                ])
              ])
            ];
          }
        }),
        price: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="text-sm font-medium text-gray-900 text-right"${_scopeId}>${ssrInterpolate(formatCurrency(item.price || 0))}</div>`);
          } else {
            return [
              createVNode("div", { class: "text-sm font-medium text-gray-900 text-right" }, toDisplayString(formatCurrency(item.price || 0)), 1)
            ];
          }
        }),
        date: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(formatDate(item.createdAt))}</div>`);
          } else {
            return [
              createVNode("div", { class: "text-sm text-gray-600" }, toDisplayString(formatDate(item.createdAt)), 1)
            ];
          }
        }),
        actions: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: `/admin/reparations/${item.id}`
            }, {
              default: withCtx((_, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<button class="text-gray-400 hover:text-indigo-600"${ssrRenderAttr("title", unref(t)("reparations.view"))}${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:eye",
                    class: "h-4 w-4"
                  }, null, _parent3, _scopeId2));
                  _push3(`</button>`);
                } else {
                  return [
                    createVNode("button", {
                      class: "text-gray-400 hover:text-indigo-600",
                      title: unref(t)("reparations.view")
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:eye",
                        class: "h-4 w-4"
                      })
                    ], 8, ["title"])
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
            if (["draft", "received", "diagnosed", "in_progress"].includes(item.status)) {
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: `/admin/reparations/${item.id}/edit`
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<button class="text-gray-400 hover:text-indigo-600"${ssrRenderAttr("title", unref(t)("app.edit"))}${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: "lucide:pencil",
                      class: "h-4 w-4"
                    }, null, _parent3, _scopeId2));
                    _push3(`</button>`);
                  } else {
                    return [
                      createVNode("button", {
                        class: "text-gray-400 hover:text-indigo-600",
                        title: unref(t)("app.edit")
                      }, [
                        createVNode(_component_Icon, {
                          name: "lucide:pencil",
                          class: "h-4 w-4"
                        })
                      ], 8, ["title"])
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (!["completed", "returned"].includes(item.status)) {
              _push2(`<button class="text-gray-400 hover:text-red-600"${ssrRenderAttr("title", unref(t)("reparations.delete"))}${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:trash-2",
                class: "h-4 w-4"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-center gap-2" }, [
                createVNode(_component_NuxtLink, {
                  to: `/admin/reparations/${item.id}`
                }, {
                  default: withCtx(() => [
                    createVNode("button", {
                      class: "text-gray-400 hover:text-indigo-600",
                      title: unref(t)("reparations.view")
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:eye",
                        class: "h-4 w-4"
                      })
                    ], 8, ["title"])
                  ]),
                  _: 1
                }, 8, ["to"]),
                ["draft", "received", "diagnosed", "in_progress"].includes(item.status) ? (openBlock(), createBlock(_component_NuxtLink, {
                  key: 0,
                  to: `/admin/reparations/${item.id}/edit`
                }, {
                  default: withCtx(() => [
                    createVNode("button", {
                      class: "text-gray-400 hover:text-indigo-600",
                      title: unref(t)("app.edit")
                    }, [
                      createVNode(_component_Icon, {
                        name: "lucide:pencil",
                        class: "h-4 w-4"
                      })
                    ], 8, ["title"])
                  ]),
                  _: 1
                }, 8, ["to"])) : createCommentVNode("", true),
                !["completed", "returned"].includes(item.status) ? (openBlock(), createBlock("button", {
                  key: 1,
                  onClick: ($event) => deleteReparation(item.id),
                  class: "text-gray-400 hover:text-red-600",
                  title: unref(t)("reparations.delete")
                }, [
                  createVNode(_component_Icon, {
                    name: "lucide:trash-2",
                    class: "h-4 w-4"
                  })
                ], 8, ["onClick", "title"])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/reparations/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-Bg0AXNgS.mjs.map

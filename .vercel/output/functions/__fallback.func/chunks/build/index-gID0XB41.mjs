import { a as useI18n, e as useFetch, _ as __nuxt_component_0$1, n as navigateTo } from './server.mjs';
import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { _ as __nuxt_component_2$1 } from './DataTable-BMq6H2RQ.mjs';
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
    const addToast = (options) => {
      toast.add({
        title: options.title,
        description: options.message,
        type: options.type
      });
    };
    const dateRange = ref("30d");
    const customFrom = ref("");
    const customTo = ref("");
    const searchQuery = ref("");
    const sourceFilter = ref("");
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
    const { data: sales, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(() => {
      const params = new URLSearchParams();
      params.append("startDate", dateParams.value.startDate);
      params.append("endDate", dateParams.value.endDate);
      if (searchQuery.value.trim()) {
        params.append("search", searchQuery.value.trim());
      }
      if (sourceFilter.value) {
        params.append("source", sourceFilter.value);
      }
      return `/api/sales?${params.toString()}`;
    }, "$31TyzWTQ5f")), __temp = await __temp, __restore(), __temp);
    watch(searchQuery, () => {
      refresh();
    });
    watch([dateRange, customFrom, customTo, sourceFilter], () => {
      refresh();
    });
    const { data: settings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", "$eIchNUg46X")), __temp = await __temp, __restore(), __temp);
    const currency = computed(() => settings.value?.currency || "DZD");
    const isCleaningDrafts = ref(false);
    async function cleanupDrafts() {
      if (!confirm(t("sales.confirm_cleanup_drafts"))) return;
      isCleaningDrafts.value = true;
      try {
        const result = await $fetch("/api/sales/__cleanup-drafts", { method: "POST" });
        addToast({
          title: t("app.success"),
          message: `${result.deletedCount} ${t("sales.drafts_deleted")}`,
          type: "success"
        });
        await refresh();
      } catch (error) {
        addToast({
          title: t("errors.server_error"),
          message: error.message,
          type: "error"
        });
      } finally {
        isCleaningDrafts.value = false;
      }
    }
    async function deleteSale(saleId) {
      if (!confirm(t("sales.confirm_delete"))) return;
      try {
        await $fetch(`/api/sales/${saleId}`, { method: "DELETE" });
        addToast({
          title: t("app.success"),
          message: t("sales.sale_deleted"),
          type: "success"
        });
        await refresh();
      } catch (error) {
        addToast({
          title: t("errors.server_error"),
          message: error.data?.message || error.message,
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
    const hasDraftSales = computed(
      () => (sales.value || []).some((s) => s.status === "draft")
    );
    const columns = [
      { key: "id", label: "ID" },
      { key: "type", label: t("sales.type") },
      { key: "createdAt", label: t("sales.sale_date") },
      { key: "customer", label: t("sales.customer") },
      { key: "items", label: t("sales.sale_items") },
      { key: "total", label: t("sales.total") },
      { key: "status", label: t("app.status") },
      { key: "actions", label: t("app.actions") }
    ];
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
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiButton = __nuxt_component_2;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_UiDataTable = __nuxt_component_2$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="bg-white rounded-lg border border-gray-200 p-4"><div class="flex flex-wrap items-center gap-3"><div class="flex-1 min-w-[250px]"><div class="relative">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:search",
        class: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
      }, null, _parent));
      _push(`<input${ssrRenderAttr("value", unref(searchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("sales.search_placeholder"))} class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"></div></div><select class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(sourceFilter)) ? ssrLooseContain(unref(sourceFilter), "") : ssrLooseEqual(unref(sourceFilter), "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("sales.all_types"))}</option><option value="product"${ssrIncludeBooleanAttr(Array.isArray(unref(sourceFilter)) ? ssrLooseContain(unref(sourceFilter), "product") : ssrLooseEqual(unref(sourceFilter), "product")) ? " selected" : ""}>${ssrInterpolate(unref(t)("sales.product_sales"))}</option><option value="reparation"${ssrIncludeBooleanAttr(Array.isArray(unref(sourceFilter)) ? ssrLooseContain(unref(sourceFilter), "reparation") : ssrLooseEqual(unref(sourceFilter), "reparation")) ? " selected" : ""}>${ssrInterpolate(unref(t)("sales.reparation_sales"))}</option></select><select class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"><option value="today"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "today") : ssrLooseEqual(unref(dateRange), "today")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.today"))}</option><option value="30d"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "30d") : ssrLooseEqual(unref(dateRange), "30d")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.last_30_days"))}</option><option value="90d"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "90d") : ssrLooseEqual(unref(dateRange), "90d")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.last_90_days"))}</option><option value="1y"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "1y") : ssrLooseEqual(unref(dateRange), "1y")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.last_year"))}</option><option value="custom"${ssrIncludeBooleanAttr(Array.isArray(unref(dateRange)) ? ssrLooseContain(unref(dateRange), "custom") : ssrLooseEqual(unref(dateRange), "custom")) ? " selected" : ""}>${ssrInterpolate(unref(t)("finance.custom"))}</option></select>`);
      if (unref(dateRange) === "custom") {
        _push(`<input${ssrRenderAttr("value", unref(customFrom))} type="date" class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">`);
      } else {
        _push(`<!---->`);
      }
      if (unref(dateRange) === "custom") {
        _push(`<span class="text-gray-500 text-sm">${ssrInterpolate(unref(t)("app.to"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(dateRange) === "custom") {
        _push(`<input${ssrRenderAttr("value", unref(customTo))} type="date" class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-gray-900">${ssrInterpolate(unref(t)("sales.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("sales.description"))}</p></div><div class="flex items-center gap-3">`);
      if (unref(hasDraftSales)) {
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          loading: unref(isCleaningDrafts),
          onClick: cleanupDrafts
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:trash-2",
                class: "h-4 w-4 mr-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("sales.cleanup_drafts"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:trash-2",
                  class: "h-4 w-4 mr-2"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("sales.cleanup_drafts")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/sales/draft" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, { variant: "outline" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:file-edit",
                    class: "h-4 w-4 mr-2"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(unref(t)("sales.drafts"))}`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:file-edit",
                      class: "h-4 w-4 mr-2"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("sales.drafts")), 1)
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
                    name: "lucide:file-edit",
                    class: "h-4 w-4 mr-2"
                  }),
                  createTextVNode(" " + toDisplayString(unref(t)("sales.drafts")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/stock/scan" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, { variant: "primary" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:plus",
                    class: "h-4 w-4 mr-2"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(unref(t)("sales.create_sale"))}`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:plus",
                      class: "h-4 w-4 mr-2"
                    }),
                    createTextVNode(" " + toDisplayString(unref(t)("sales.create_sale")), 1)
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
                    name: "lucide:plus",
                    class: "h-4 w-4 mr-2"
                  }),
                  createTextVNode(" " + toDisplayString(unref(t)("sales.create_sale")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(_component_UiDataTable, {
        columns,
        data: unref(sales) || [],
        loading: unref(pending),
        "empty-title": unref(t)("sales.no_sales"),
        "empty-description": unref(t)("sales.no_sales_description"),
        "empty-icon": "lucide:receipt",
        hoverable: ""
      }, {
        id: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="font-mono text-xs text-gray-500"${_scopeId}>${ssrInterpolate(item.id.slice(0, 12))}... </span>`);
          } else {
            return [
              createVNode("span", { class: "font-mono text-xs text-gray-500" }, toDisplayString(item.id.slice(0, 12)) + "... ", 1)
            ];
          }
        }),
        type: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (item.sourceType === "reparation") {
              _push2(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:wrench",
                class: "h-3 w-3"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("sales.reparation"))}</span>`);
            } else {
              _push2(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:package",
                class: "h-3 w-3"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("sales.product"))}</span>`);
            }
          } else {
            return [
              item.sourceType === "reparation" ? (openBlock(), createBlock("span", {
                key: 0,
                class: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
              }, [
                createVNode(_component_Icon, {
                  name: "lucide:wrench",
                  class: "h-3 w-3"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("sales.reparation")), 1)
              ])) : (openBlock(), createBlock("span", {
                key: 1,
                class: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
              }, [
                createVNode(_component_Icon, {
                  name: "lucide:package",
                  class: "h-3 w-3"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("sales.product")), 1)
              ]))
            ];
          }
        }),
        createdAt: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(formatDate(item.createdAt))}`);
          } else {
            return [
              createTextVNode(toDisplayString(formatDate(item.createdAt)), 1)
            ];
          }
        }),
        customer: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(item.customer?.name || item.supplier?.name || "-")}`);
          } else {
            return [
              createTextVNode(toDisplayString(item.customer?.name || item.supplier?.name || "-"), 1)
            ];
          }
        }),
        items: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (item.sourceType === "reparation") {
              _push2(`<span class="text-gray-600 text-sm"${_scopeId}>${ssrInterpolate((item.reportedIssue || "").substring(0, 40))}${ssrInterpolate((item.reportedIssue || "").length > 40 ? "..." : "")}</span>`);
            } else {
              _push2(`<span class="text-gray-600"${_scopeId}>${ssrInterpolate(item.items?.length || 0)} ${ssrInterpolate(unref(t)("sales.sale_items"))}</span>`);
            }
          } else {
            return [
              item.sourceType === "reparation" ? (openBlock(), createBlock("span", {
                key: 0,
                class: "text-gray-600 text-sm"
              }, toDisplayString((item.reportedIssue || "").substring(0, 40)) + toDisplayString((item.reportedIssue || "").length > 40 ? "..." : ""), 1)) : (openBlock(), createBlock("span", {
                key: 1,
                class: "text-gray-600"
              }, toDisplayString(item.items?.length || 0) + " " + toDisplayString(unref(t)("sales.sale_items")), 1))
            ];
          }
        }),
        total: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(formatCurrency(item.totalAmount || 0))}</span>`);
          } else {
            return [
              createVNode("span", { class: "font-medium text-gray-900" }, toDisplayString(formatCurrency(item.totalAmount || 0)), 1)
            ];
          }
        }),
        status: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="${ssrRenderClass([getStatusColor(item.status), "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"])}"${_scopeId}>${ssrInterpolate(unref(t)(`sales.${item.status}`))}</span>`);
          } else {
            return [
              createVNode("span", {
                class: ["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getStatusColor(item.status)]
              }, toDisplayString(unref(t)(`sales.${item.status}`)), 3)
            ];
          }
        }),
        actions: withCtx(({ item }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "ghost",
              size: "sm",
              onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))(item.sourceType === "reparation" ? `/admin/reparations/${item.id}` : `/admin/sales/${item.id}`)
            }, {
              default: withCtx((_, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:eye",
                    class: "h-4 w-4"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:eye",
                      class: "h-4 w-4"
                    })
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
            if (item.sourceType === "product" && item.status === "draft") {
              _push2(ssrRenderComponent(_component_UiButton, {
                variant: "ghost",
                size: "sm",
                onClick: ($event) => deleteSale(item.id)
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: "lucide:trash-2",
                      class: "h-4 w-4 text-red-500"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_Icon, {
                        name: "lucide:trash-2",
                        class: "h-4 w-4 text-red-500"
                      })
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-2" }, [
                createVNode(_component_UiButton, {
                  variant: "ghost",
                  size: "sm",
                  onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))(item.sourceType === "reparation" ? `/admin/reparations/${item.id}` : `/admin/sales/${item.id}`)
                }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: "lucide:eye",
                      class: "h-4 w-4"
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                item.sourceType === "product" && item.status === "draft" ? (openBlock(), createBlock(_component_UiButton, {
                  key: 0,
                  variant: "ghost",
                  size: "sm",
                  onClick: ($event) => deleteSale(item.id)
                }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: "lucide:trash-2",
                      class: "h-4 w-4 text-red-500"
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/sales/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-gID0XB41.mjs.map

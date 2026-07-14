import { a as useI18n, c as useRoute, f as useRouter, e as useFetch, _ as __nuxt_component_0$1, n as navigateTo } from './server.mjs';
import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { _ as __nuxt_component_2$1 } from './DataTable-BMq6H2RQ.mjs';
import { defineComponent, withAsyncContext, computed, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, createBlock, createCommentVNode, openBlock, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute();
    useRouter();
    const toast = useToast();
    const repId = route.params.id;
    const { data: reparation, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(`/api/reparations/${repId}`, "$E9vBuaIW9J")), __temp = await __temp, __restore(), __temp);
    const { data: settings } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", "$TpOQkQ5uz8")), __temp = await __temp, __restore(), __temp);
    const currency = computed(() => settings.value?.currency || "DZD");
    const formatCurrency = (value) => {
      return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: currency.value
      }).format(value);
    };
    const formatDate = (date) => {
      if (!date) return "-";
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
    const isEditable = computed(() => {
      if (!reparation.value) return false;
      return ["draft", "received", "diagnosed", "in_progress"].includes(reparation.value.status);
    });
    const isUpdatingStatus = ref(false);
    async function updateStatus(newStatus) {
      if (!confirm(t("reparations.messages.status_updated"))) return;
      isUpdatingStatus.value = true;
      try {
        await $fetch(`/api/reparations/${repId}/status`, {
          method: "PATCH",
          body: { status: newStatus }
        });
        toast.add({
          title: t("app.success"),
          description: t("reparations.messages.status_updated"),
          type: "success"
        });
        await refresh();
      } catch (error2) {
        toast.add({
          title: t("errors.server_error"),
          description: error2.data?.message || error2.message,
          type: "error"
        });
      } finally {
        isUpdatingStatus.value = false;
      }
    }
    const printReceipt = () => {
      (void 0).print();
    };
    const partsColumns = [
      { key: "name", label: t("reparations.fields.part_name"), width: "w-1/2" },
      { key: "quantity", label: t("reparations.fields.quantity"), width: "w-1/6", align: "right" },
      { key: "unitCost", label: t("reparations.fields.unit_cost"), width: "w-1/6", align: "right" },
      { key: "lineTotal", label: t("reparations.fields.line_total"), width: "w-1/6", align: "right" }
    ];
    const paymentsColumns = [
      { key: "date", label: t("app.date"), width: "w-1/3" },
      { key: "amount", label: t("payments.amount"), width: "w-1/3", align: "right" },
      { key: "method", label: t("payments.method"), width: "w-1/3" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiButton = __nuxt_component_2;
      const _component_UiDataTable = __nuxt_component_2$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))} data-v-27a606ea>`);
      if (unref(pending)) {
        _push(`<div class="flex items-center justify-center py-12" data-v-27a606ea>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-8 w-8 text-primary-600 animate-spin"
        }, null, _parent));
        _push(`</div>`);
      } else if (unref(error)) {
        _push(`<div class="bg-red-50 rounded-xl p-8 text-center" data-v-27a606ea>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:alert-circle",
          class: "h-12 w-12 text-red-400 mx-auto mb-4"
        }, null, _parent));
        _push(`<h3 class="text-lg font-medium text-red-800 mb-2" data-v-27a606ea>${ssrInterpolate(unref(t)("errors.not_found"))}</h3><p class="text-sm text-red-600 mb-4" data-v-27a606ea>Reparation not found</p>`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))("/admin/reparations")
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-left",
                class: "h-4 w-4 mr-2"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(t)("app.back"))}`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "lucide:arrow-left",
                  class: "h-4 w-4 mr-2"
                }),
                createTextVNode(" " + toDisplayString(unref(t)("app.back")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else if (unref(reparation)) {
        _push(`<div class="print:bg-white" data-v-27a606ea><div class="flex items-center justify-between print:hidden" data-v-27a606ea><div class="flex items-center gap-4" data-v-27a606ea>`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "ghost",
          size: "sm",
          onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))("/admin/reparations")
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
        _push(`<div data-v-27a606ea><h1 class="text-2xl font-bold text-gray-900" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.view"))}</h1><p class="text-sm text-gray-500 font-mono" data-v-27a606ea>${ssrInterpolate(unref(reparation).id)}</p></div></div><div class="flex items-center gap-3" data-v-27a606ea>`);
        if (unref(isEditable)) {
          _push(ssrRenderComponent(_component_UiButton, {
            variant: "outline",
            onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))(`/admin/reparations/${unref(repId)}/edit`)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:pencil",
                  class: "h-4 w-4 mr-2"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(t)("app.edit"))}`);
              } else {
                return [
                  createVNode(_component_Icon, {
                    name: "lucide:pencil",
                    class: "h-4 w-4 mr-2"
                  }),
                  createTextVNode(" " + toDisplayString(unref(t)("app.edit")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "outline",
          onClick: printReceipt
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
        if (unref(reparation).status === "draft") {
          _push(ssrRenderComponent(_component_UiButton, {
            onClick: ($event) => updateStatus("received"),
            loading: unref(isUpdatingStatus)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:check",
                  class: "h-4 w-4 mr-2"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(t)("reparations.actions.confirm_repair"))}`);
              } else {
                return [
                  createVNode(_component_Icon, {
                    name: "lucide:check",
                    class: "h-4 w-4 mr-2"
                  }),
                  createTextVNode(" " + toDisplayString(unref(t)("reparations.actions.confirm_repair")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (unref(reparation).status === "received") {
          _push(ssrRenderComponent(_component_UiButton, {
            onClick: ($event) => updateStatus("diagnosed"),
            loading: unref(isUpdatingStatus)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("reparations.actions.mark_diagnosed"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("reparations.actions.mark_diagnosed")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (unref(reparation).status === "diagnosed") {
          _push(ssrRenderComponent(_component_UiButton, {
            onClick: ($event) => updateStatus("in_progress"),
            loading: unref(isUpdatingStatus)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("reparations.actions.mark_in_progress"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("reparations.actions.mark_in_progress")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (unref(reparation).status === "in_progress") {
          _push(ssrRenderComponent(_component_UiButton, {
            onClick: ($event) => updateStatus("completed"),
            loading: unref(isUpdatingStatus)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("reparations.actions.mark_completed"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("reparations.actions.mark_completed")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (unref(reparation).status === "completed") {
          _push(ssrRenderComponent(_component_UiButton, {
            onClick: ($event) => updateStatus("returned"),
            loading: unref(isUpdatingStatus)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("reparations.actions.mark_returned"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("reparations.actions.mark_returned")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
        if (unref(reparation).status === "draft") {
          _push(`<div class="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between print:hidden" data-v-27a606ea><div class="flex items-center gap-3" data-v-27a606ea>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:file-edit",
            class: "h-6 w-6 text-amber-600"
          }, null, _parent));
          _push(`<div data-v-27a606ea><h3 class="font-medium text-amber-800" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.messages.draft_notice"))}</h3><p class="text-sm text-amber-600" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.messages.draft_notice_description"))}</p></div></div>`);
          _push(ssrRenderComponent(_component_UiButton, {
            onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))(`/admin/reparations/${unref(repId)}/edit`)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:pencil",
                  class: "h-4 w-4 mr-2"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(t)("reparations.actions.continue_editing"))}`);
              } else {
                return [
                  createVNode(_component_Icon, {
                    name: "lucide:pencil",
                    class: "h-4 w-4 mr-2"
                  }),
                  createTextVNode(" " + toDisplayString(unref(t)("reparations.actions.continue_editing")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="bg-white rounded-xl shadow-sm p-6 mt-6 print:shadow-none print:mt-0" data-v-27a606ea><div class="flex justify-between items-start mb-8 pb-6 border-b" data-v-27a606ea><div data-v-27a606ea><h2 class="text-xl font-bold text-gray-900" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.title"))}</h2><p class="text-sm text-gray-500 mt-1" data-v-27a606ea>${ssrInterpolate(formatDate(unref(reparation).createdAt))}</p></div><span class="${ssrRenderClass([getStatusColor(unref(reparation).status), "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"])}" data-v-27a606ea>${ssrInterpolate(unref(t)(`reparations.status.${unref(reparation).status}`))}</span></div><div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" data-v-27a606ea><div data-v-27a606ea><h3 class="text-sm font-medium text-gray-500 mb-1" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.customer"))}</h3><p class="font-medium text-gray-900" data-v-27a606ea>${ssrInterpolate(unref(reparation).customer?.name || unref(t)("app.none"))}</p>`);
        if (unref(reparation).customer?.phone) {
          _push(`<p class="text-sm text-gray-600" data-v-27a606ea>${ssrInterpolate(unref(reparation).customer.phone)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div data-v-27a606ea><h3 class="text-sm font-medium text-gray-500 mb-1" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.received_date"))}</h3><p data-v-27a606ea>${ssrInterpolate(formatDate(unref(reparation).createdAt))}</p>`);
        if (unref(reparation).returnedAt) {
          _push(`<p class="text-sm text-gray-600 mt-1" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.returned_date"))}: ${ssrInterpolate(formatDate(unref(reparation).returnedAt))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div data-v-27a606ea><h3 class="text-sm font-medium text-gray-500 mb-1" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.handled_by"))}</h3><p data-v-27a606ea>${ssrInterpolate(unref(reparation).handler?.name || unref(t)("app.none"))}</p></div></div><div class="mb-8 p-4 bg-yellow-50 rounded-lg border border-yellow-100" data-v-27a606ea><h3 class="text-sm font-medium text-yellow-800 mb-2" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.reported_issue"))}</h3><p class="text-gray-900" data-v-27a606ea>${ssrInterpolate(unref(reparation).reportedIssue || "-")}</p></div>`);
        if (unref(reparation).diagnosis) {
          _push(`<div class="mb-8 p-4 bg-purple-50 rounded-lg border border-purple-100" data-v-27a606ea><h3 class="text-sm font-medium text-purple-800 mb-2" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.diagnosis"))}</h3><p class="text-gray-900" data-v-27a606ea>${ssrInterpolate(unref(reparation).diagnosis)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(reparation).repairNotes) {
          _push(`<div class="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-100" data-v-27a606ea><h3 class="text-sm font-medium text-blue-800 mb-2" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.repair_notes"))}</h3><p class="text-gray-900" data-v-27a606ea>${ssrInterpolate(unref(reparation).repairNotes)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(reparation).items && unref(reparation).items.length > 0) {
          _push(`<div class="mb-8" data-v-27a606ea><h3 class="text-lg font-semibold text-gray-900 mb-4" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.parts"))}</h3>`);
          _push(ssrRenderComponent(_component_UiDataTable, {
            columns: partsColumns,
            data: unref(reparation).items,
            loading: false
          }, {
            name: withCtx(({ item }, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="text-sm" data-v-27a606ea${_scopeId}><div class="font-medium text-gray-900" data-v-27a606ea${_scopeId}>${ssrInterpolate(item.product?.name || "Custom Part")}</div>`);
                if (item.product?.sku) {
                  _push2(`<div class="text-xs text-gray-500" data-v-27a606ea${_scopeId}>SKU: ${ssrInterpolate(item.product.sku)}</div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-sm" }, [
                    createVNode("div", { class: "font-medium text-gray-900" }, toDisplayString(item.product?.name || "Custom Part"), 1),
                    item.product?.sku ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "text-xs text-gray-500"
                    }, "SKU: " + toDisplayString(item.product.sku), 1)) : createCommentVNode("", true)
                  ])
                ];
              }
            }),
            quantity: withCtx(({ item }, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="text-sm text-gray-900 text-right" data-v-27a606ea${_scopeId}>${ssrInterpolate(item.quantity)}</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-sm text-gray-900 text-right" }, toDisplayString(item.quantity), 1)
                ];
              }
            }),
            unitCost: withCtx(({ item }, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="text-sm text-gray-900 text-right" data-v-27a606ea${_scopeId}>${ssrInterpolate(formatCurrency(item.unitCost || 0))}</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-sm text-gray-900 text-right" }, toDisplayString(formatCurrency(item.unitCost || 0)), 1)
                ];
              }
            }),
            lineTotal: withCtx(({ item }, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="text-sm font-medium text-gray-900 text-right" data-v-27a606ea${_scopeId}>${ssrInterpolate(formatCurrency(item.lineTotal || 0))}</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-sm font-medium text-gray-900 text-right" }, toDisplayString(formatCurrency(item.lineTotal || 0)), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="border-t pt-6" data-v-27a606ea><div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-v-27a606ea><div class="space-y-2" data-v-27a606ea><h3 class="text-sm font-medium text-gray-500 mb-3" data-v-27a606ea>${ssrInterpolate(unref(t)("finance.costs"))}</h3><div class="flex justify-between text-sm" data-v-27a606ea><span class="text-gray-600" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.parts_cost"))}</span><span class="font-medium" data-v-27a606ea>${ssrInterpolate(formatCurrency(unref(reparation).partsCost || 0))}</span></div><div class="flex justify-between text-sm" data-v-27a606ea><span class="text-gray-600" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.labor_cost"))}</span><span class="font-medium" data-v-27a606ea>${ssrInterpolate(formatCurrency(unref(reparation).laborCost || 0))}</span></div><div class="flex justify-between text-sm font-semibold border-t pt-2" data-v-27a606ea><span data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.total_cost"))}</span><span data-v-27a606ea>${ssrInterpolate(formatCurrency(unref(reparation).totalCost || 0))}</span></div></div><div class="space-y-2" data-v-27a606ea><h3 class="text-sm font-medium text-gray-500 mb-3" data-v-27a606ea>${ssrInterpolate(unref(t)("finance.pricing"))}</h3><div class="flex justify-between text-sm" data-v-27a606ea><span class="text-gray-600" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.price"))}</span><span class="font-medium text-lg" data-v-27a606ea>${ssrInterpolate(formatCurrency(unref(reparation).price || 0))}</span></div><div class="flex justify-between text-sm" data-v-27a606ea><span class="text-gray-600" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.deposit"))}</span><span class="font-medium" data-v-27a606ea>${ssrInterpolate(formatCurrency(unref(reparation).depositAmount || 0))}</span></div></div><div class="space-y-2" data-v-27a606ea><h3 class="text-sm font-medium text-gray-500 mb-3" data-v-27a606ea>${ssrInterpolate(unref(t)("payments.title"))}</h3><div class="flex justify-between text-sm" data-v-27a606ea><span class="text-gray-600" data-v-27a606ea>${ssrInterpolate(unref(t)("reparations.fields.paid_amount"))}</span><span class="font-medium" data-v-27a606ea>${ssrInterpolate(formatCurrency(unref(reparation).paidAmount || 0))}</span></div><div class="flex justify-between text-sm" data-v-27a606ea><span class="text-gray-600" data-v-27a606ea>${ssrInterpolate(unref(t)("sales.balance"))}</span><span class="${ssrRenderClass([unref(reparation).price - unref(reparation).paidAmount > 0 ? "text-red-600" : "text-green-600", "font-medium"])}" data-v-27a606ea>${ssrInterpolate(formatCurrency((unref(reparation).price || 0) - (unref(reparation).paidAmount || 0)))}</span></div><div class="flex justify-between text-sm font-semibold border-t pt-2" data-v-27a606ea><span data-v-27a606ea>${ssrInterpolate(unref(t)("app.status"))}</span><span class="${ssrRenderClass({
          "text-green-600": unref(reparation).paymentStatus === "paid",
          "text-yellow-600": unref(reparation).paymentStatus === "partial",
          "text-red-600": unref(reparation).paymentStatus === "unpaid"
        })}" data-v-27a606ea>${ssrInterpolate(unref(t)(`reparations.payment.${unref(reparation).paymentStatus}`))}</span></div></div></div></div>`);
        if (unref(reparation).payments && unref(reparation).payments.length > 0) {
          _push(`<div class="mt-8 border-t pt-6" data-v-27a606ea><h3 class="text-lg font-semibold text-gray-900 mb-4" data-v-27a606ea>${ssrInterpolate(unref(t)("payments.title"))}</h3>`);
          _push(ssrRenderComponent(_component_UiDataTable, {
            columns: paymentsColumns,
            data: unref(reparation).payments,
            loading: false
          }, {
            date: withCtx(({ item }, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="text-sm text-gray-900" data-v-27a606ea${_scopeId}>${ssrInterpolate(formatDate(item.createdAt))}</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-sm text-gray-900" }, toDisplayString(formatDate(item.createdAt)), 1)
                ];
              }
            }),
            amount: withCtx(({ item }, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="text-sm font-medium text-gray-900 text-right" data-v-27a606ea${_scopeId}>${ssrInterpolate(formatCurrency(item.amount))}</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-sm font-medium text-gray-900 text-right" }, toDisplayString(formatCurrency(item.amount)), 1)
                ];
              }
            }),
            method: withCtx(({ item }, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="text-sm text-gray-600" data-v-27a606ea${_scopeId}>${ssrInterpolate(item.paymentMethod)}</div>`);
              } else {
                return [
                  createVNode("div", { class: "text-sm text-gray-600" }, toDisplayString(item.paymentMethod), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/reparations/[id]/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-27a606ea"]]);

export { index as default };
//# sourceMappingURL=index-BOuen2RJ.mjs.map

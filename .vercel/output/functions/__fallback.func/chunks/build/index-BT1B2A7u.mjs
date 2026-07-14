import { _ as __nuxt_component_2$1 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, g as useSettings, e as useFetch, u as useHead, _ as __nuxt_component_0$1, n as navigateTo } from './server.mjs';
import { defineComponent, ref, withAsyncContext, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, createBlock, createCommentVNode, openBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
import { ac as normalizePhone, b0 as whatsappLink } from '../nitro/nitro.mjs';
import { _ as __nuxt_component_3 } from './EmptyState-Zgd62iW4.mjs';
import { _ as __nuxt_component_2$2 } from './Modal-BZU919_X.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { u as useToast } from './useToast-isk-SqHT.mjs';
import { u as useAuth } from './useAuth-R0TTiTcO.mjs';
import 'pinia';
import 'vue-router';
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
import 'drizzle-orm/d1';
import 'drizzle-orm/sqlite-proxy';
import 'drizzle-orm/sqlite-core';
import '@iconify/utils';
import 'consola';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "WhatsAppButton",
  __ssrInlineRender: true,
  props: {
    phone: {},
    message: { default: "" },
    size: { default: "sm" },
    label: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const { settings } = useSettings();
    const countryCode = computed(() => settings.value?.phoneCountryCode || "+213");
    const normalized = computed(() => normalizePhone(props.phone, countryCode.value));
    const href = computed(
      () => whatsappLink(props.phone, countryCode.value, props.message || void 0)
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      if (unref(href)) {
        _push(`<a${ssrRenderAttrs(mergeProps({
          href: unref(href),
          target: "_blank",
          rel: "noopener",
          class: ["inline-flex items-center justify-center gap-1.5 rounded-md bg-[#25D366]/10 font-medium text-[#128C4A] transition-colors hover:bg-[#25D366]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]", __props.size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3 text-sm"],
          title: unref(t)("orders.whatsapp.open", { phone: unref(normalized) })
        }, _attrs))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:message-circle",
          class: __props.size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"
        }, null, _parent));
        if (__props.label) {
          _push(`<span>WhatsApp</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</a>`);
      } else {
        _push(`<span${ssrRenderAttrs(mergeProps({
          class: ["inline-flex cursor-not-allowed items-center justify-center gap-1.5 rounded-md bg-gray-100 font-medium text-gray-400", __props.size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3 text-sm"],
          title: unref(t)("orders.whatsapp.invalid"),
          "aria-disabled": true
        }, _attrs))}>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:message-circle",
          class: __props.size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"
        }, null, _parent));
        if (__props.label) {
          _push(`<span>WhatsApp</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</span>`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/WhatsAppButton.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main$1, { __name: "AdminWhatsAppButton" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const toast = useToast();
    const { currencySymbol } = useSettings();
    const { canEdit } = useAuth();
    const statusFilter = ref("");
    const { data, refresh, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/orders", {
      query: computed(() => statusFilter.value ? { status: statusFilter.value } : {})
    }, "$szt6rDmvxA")), __temp = await __temp, __restore(), __temp);
    const orders = computed(() => data.value?.orders || []);
    const counts = computed(() => data.value?.counts || { new: 0, confirmed: 0, delivered: 0, cancelled: 0 });
    const totalCount = computed(
      () => counts.value.new + counts.value.confirmed + counts.value.delivered + counts.value.cancelled
    );
    const tabs = computed(() => [
      { key: "", label: t("orders.tabs.all"), count: totalCount.value },
      { key: "new", label: t("orders.status.new"), count: counts.value.new },
      { key: "confirmed", label: t("orders.status.confirmed"), count: counts.value.confirmed },
      { key: "delivered", label: t("orders.status.delivered"), count: counts.value.delivered },
      { key: "cancelled", label: t("orders.status.cancelled"), count: counts.value.cancelled }
    ]);
    const statusStyles = {
      new: "bg-cobalt-50 text-cobalt-700",
      confirmed: "bg-warning-muted text-warning",
      delivered: "bg-success-muted text-success",
      cancelled: "bg-gray-100 text-gray-500"
    };
    const selectedOrder = ref(null);
    const actionLoading = ref(false);
    function fmt(n) {
      return `${(n ?? 0).toLocaleString()} ${currencySymbol.value}`;
    }
    function fmtDate(d) {
      if (!d) return "";
      return new Date(d).toLocaleString();
    }
    function waMessage(order) {
      return t("orders.whatsapp.message", {
        name: order.customerName,
        number: order.orderNumber
      });
    }
    async function setStatus(order, status) {
      actionLoading.value = true;
      try {
        await $fetch(`/api/orders/${order.id}/status`, {
          method: "PUT",
          body: { status }
        });
        toast.success(t(`orders.actions.${status}Done`));
        selectedOrder.value = null;
        await refresh();
      } catch (e) {
        if (e?.data?.data?.items) {
          const lines = e.data.data.items.map((i) => `${i.productName}: ${i.available}/${i.requested}`).join(", ");
          toast.error(t("orders.errors.insufficientStock"), lines);
        } else {
          toast.error(e?.data?.message || t("orders.errors.generic"));
        }
      } finally {
        actionLoading.value = false;
      }
    }
    async function convertToSale(order) {
      actionLoading.value = true;
      try {
        const res = await $fetch(`/api/orders/${order.id}/convert`, { method: "POST" });
        toast.success(t("orders.actions.converted"));
        selectedOrder.value = null;
        await refresh();
        await navigateTo(`/admin/sales/${res.saleId}`);
      } catch (e) {
        toast.error(e?.data?.message || t("orders.errors.generic"));
      } finally {
        actionLoading.value = false;
      }
    }
    useHead({ title: t("orders.title") });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = __nuxt_component_2$1;
      const _component_Icon = __nuxt_component_0$1;
      const _component_AdminWhatsAppButton = __nuxt_component_2;
      const _component_UiEmptyState = __nuxt_component_3;
      const _component_UiModal = __nuxt_component_2$2;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-3"><div><h1 class="text-2xl font-bold text-gray-900">${ssrInterpolate(unref(t)("orders.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("orders.subtitle"))}</p></div>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "outline",
        size: "sm",
        disabled: unref(pending),
        onClick: ($event) => unref(refresh)()
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:refresh-cw",
              class: ["h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5", unref(pending) ? "animate-spin" : ""]
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("app.refresh"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:refresh-cw",
                class: ["h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5", unref(pending) ? "animate-spin" : ""]
              }, null, 8, ["class"]),
              createTextVNode(" " + toDisplayString(unref(t)("app.refresh")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex flex-wrap gap-2" role="tablist"><!--[-->`);
      ssrRenderList(unref(tabs), (tab) => {
        _push(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", unref(statusFilter) === tab.key)} class="${ssrRenderClass([
          unref(statusFilter) === tab.key ? "border-primary-600 bg-primary-600 text-white" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50",
          "flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors"
        ])}">${ssrInterpolate(tab.label)} <span class="${ssrRenderClass([unref(statusFilter) === tab.key ? "bg-white/20" : "bg-gray-100", "rounded-full px-1.5 text-xs"])}">${ssrInterpolate(tab.count)}</span></button>`);
      });
      _push(`<!--]--></div><div class="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"><div class="overflow-x-auto"><table class="w-full text-sm"><thead><tr class="border-b border-gray-100 bg-gray-50/60 text-xs uppercase tracking-wide text-gray-500"><th class="px-4 py-3 font-medium ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("orders.table.number"))}</th><th class="px-4 py-3 font-medium ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("orders.table.customer"))}</th><th class="hidden px-4 py-3 font-medium md:table-cell ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("orders.table.items"))}</th><th class="px-4 py-3 font-medium ltr:text-right rtl:text-left">${ssrInterpolate(unref(t)("orders.table.total"))}</th><th class="px-4 py-3 font-medium ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("orders.table.status"))}</th><th class="hidden px-4 py-3 font-medium lg:table-cell ltr:text-left rtl:text-right">${ssrInterpolate(unref(t)("orders.table.date"))}</th><th class="px-4 py-3"></th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(orders), (order) => {
        _push(`<tr class="cursor-pointer border-b border-gray-50 transition-colors last:border-0 hover:bg-gray-50/60"><td class="px-4 py-3 font-mono text-xs font-semibold text-gray-900">${ssrInterpolate(order.orderNumber)}</td><td class="px-4 py-3"><div class="font-medium text-gray-900">${ssrInterpolate(order.customerName)}</div><div class="text-xs text-gray-500" dir="ltr">${ssrInterpolate(order.phone)}</div></td><td class="hidden max-w-56 truncate px-4 py-3 text-gray-600 md:table-cell">${ssrInterpolate(order.items.map((i) => `${i.quantity}× ${i.productName}`).join(", "))}</td><td class="whitespace-nowrap px-4 py-3 font-semibold text-gray-900 ltr:text-right rtl:text-left">${ssrInterpolate(fmt(order.totalAmount))}</td><td class="px-4 py-3"><span class="${ssrRenderClass([statusStyles[order.status], "inline-flex rounded-full px-2 py-0.5 text-xs font-semibold"])}">${ssrInterpolate(unref(t)(`orders.status.${order.status}`))}</span>`);
        if (order.saleId) {
          _push(`<span class="ltr:ml-1 rtl:mr-1 inline-flex rounded-full bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-700">${ssrInterpolate(unref(t)("orders.convertedBadge"))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</td><td class="hidden whitespace-nowrap px-4 py-3 text-xs text-gray-500 lg:table-cell">${ssrInterpolate(fmtDate(order.createdAt))}</td><td class="px-4 py-3"><div class="flex items-center justify-end gap-1.5">`);
        _push(ssrRenderComponent(_component_AdminWhatsAppButton, {
          phone: order.phone,
          message: waMessage(order)
        }, null, _parent));
        if (order.status === "new" && unref(canEdit)) {
          _push(ssrRenderComponent(_component_UiButton, {
            size: "sm",
            loading: unref(actionLoading),
            onClick: ($event) => setStatus(order, "confirmed")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("orders.actions.confirm"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("orders.actions.confirm")), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></td></tr>`);
      });
      _push(`<!--]--></tbody></table></div>`);
      if (!unref(pending) && unref(orders).length === 0) {
        _push(ssrRenderComponent(_component_UiEmptyState, {
          title: unref(t)("orders.empty.title"),
          description: unref(t)("orders.empty.description")
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(pending) && unref(orders).length === 0) {
        _push(`<div class="space-y-2 p-4"><!--[-->`);
        ssrRenderList(4, (i) => {
          _push(`<div class="h-12 animate-pulse rounded-lg bg-gray-100"></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UiModal, {
        open: !!unref(selectedOrder),
        title: unref(selectedOrder) ? `${unref(t)("orders.detail.title")} ${unref(selectedOrder).orderNumber}` : "",
        size: "lg",
        onClose: ($event) => selectedOrder.value = null
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(selectedOrder)) {
              _push2(`<div class="space-y-5"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gray-50 p-4"${_scopeId}><div${_scopeId}><p class="font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(unref(selectedOrder).customerName)}</p><p class="text-sm text-gray-500" dir="ltr"${_scopeId}>${ssrInterpolate(unref(selectedOrder).phone)}</p>`);
              if (unref(selectedOrder).note) {
                _push2(`<p class="mt-1 text-sm italic text-gray-600"${_scopeId}> «${ssrInterpolate(unref(selectedOrder).note)}» </p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              _push2(ssrRenderComponent(_component_AdminWhatsAppButton, {
                phone: unref(selectedOrder).phone,
                message: waMessage(unref(selectedOrder)),
                size: "md",
                label: ""
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="overflow-hidden rounded-xl border border-gray-100"${_scopeId}><table class="w-full text-sm"${_scopeId}><thead${_scopeId}><tr class="bg-gray-50/60 text-xs uppercase text-gray-500"${_scopeId}><th class="px-3 py-2 font-medium ltr:text-left rtl:text-right"${_scopeId}>${ssrInterpolate(unref(t)("orders.table.product"))}</th><th class="px-3 py-2 font-medium ltr:text-right rtl:text-left"${_scopeId}>${ssrInterpolate(unref(t)("orders.table.qty"))}</th><th class="px-3 py-2 font-medium ltr:text-right rtl:text-left"${_scopeId}>${ssrInterpolate(unref(t)("orders.table.price"))}</th><th class="px-3 py-2 font-medium ltr:text-right rtl:text-left"${_scopeId}>${ssrInterpolate(unref(t)("orders.table.lineTotal"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(selectedOrder).items, (item) => {
                _push2(`<tr class="border-t border-gray-50"${_scopeId}><td class="px-3 py-2"${_scopeId}>${ssrInterpolate(item.productName)} `);
                if (item.variantName) {
                  _push2(`<span class="text-gray-500"${_scopeId}>· ${ssrInterpolate(item.variantName)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</td><td class="px-3 py-2 ltr:text-right rtl:text-left"${_scopeId}>${ssrInterpolate(item.quantity)}</td><td class="px-3 py-2 ltr:text-right rtl:text-left"${_scopeId}>${ssrInterpolate(fmt(item.unitPrice))}</td><td class="px-3 py-2 font-medium ltr:text-right rtl:text-left"${_scopeId}>${ssrInterpolate(fmt(item.lineTotal))}</td></tr>`);
              });
              _push2(`<!--]--></tbody><tfoot${_scopeId}><tr class="border-t border-gray-100 bg-gray-50/60"${_scopeId}><td colspan="3" class="px-3 py-2 font-semibold ltr:text-right rtl:text-left"${_scopeId}>${ssrInterpolate(unref(t)("orders.table.total"))}</td><td class="px-3 py-2 font-bold ltr:text-right rtl:text-left"${_scopeId}>${ssrInterpolate(fmt(unref(selectedOrder).totalAmount))}</td></tr></tfoot></table></div>`);
              if (unref(canEdit)) {
                _push2(`<div class="flex flex-wrap items-center justify-end gap-2"${_scopeId}>`);
                if (!unref(selectedOrder).saleId) {
                  _push2(`<!--[-->`);
                  if (unref(selectedOrder).status === "new") {
                    _push2(ssrRenderComponent(_component_UiButton, {
                      variant: "outline",
                      loading: unref(actionLoading),
                      onClick: ($event) => setStatus(unref(selectedOrder), "cancelled")
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(unref(t)("orders.actions.cancel"))}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(unref(t)("orders.actions.cancel")), 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  if (unref(selectedOrder).status === "confirmed") {
                    _push2(ssrRenderComponent(_component_UiButton, {
                      variant: "outline",
                      loading: unref(actionLoading),
                      onClick: ($event) => setStatus(unref(selectedOrder), "cancelled")
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(unref(t)("orders.actions.cancelRestock"))}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(unref(t)("orders.actions.cancelRestock")), 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  if (unref(selectedOrder).status === "new") {
                    _push2(ssrRenderComponent(_component_UiButton, {
                      loading: unref(actionLoading),
                      onClick: ($event) => setStatus(unref(selectedOrder), "confirmed")
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(unref(t)("orders.actions.confirm"))}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(unref(t)("orders.actions.confirm")), 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  if (unref(selectedOrder).status === "confirmed") {
                    _push2(ssrRenderComponent(_component_UiButton, {
                      loading: unref(actionLoading),
                      onClick: ($event) => setStatus(unref(selectedOrder), "delivered")
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(unref(t)("orders.actions.deliver"))}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(unref(t)("orders.actions.deliver")), 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  if (["confirmed", "delivered"].includes(unref(selectedOrder).status)) {
                    _push2(ssrRenderComponent(_component_UiButton, {
                      variant: "secondary",
                      loading: unref(actionLoading),
                      onClick: ($event) => convertToSale(unref(selectedOrder))
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(ssrRenderComponent(_component_Icon, {
                            name: "lucide:receipt",
                            class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
                          }, null, _parent3, _scopeId2));
                          _push3(` ${ssrInterpolate(unref(t)("orders.actions.convert"))}`);
                        } else {
                          return [
                            createVNode(_component_Icon, {
                              name: "lucide:receipt",
                              class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
                            }),
                            createTextVNode(" " + toDisplayString(unref(t)("orders.actions.convert")), 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`<!--]-->`);
                } else {
                  _push2(ssrRenderComponent(_component_NuxtLink, {
                    to: `/admin/sales/${unref(selectedOrder).saleId}`
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(ssrRenderComponent(_component_UiButton, { variant: "secondary" }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(ssrRenderComponent(_component_Icon, {
                                name: "lucide:receipt",
                                class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
                              }, null, _parent4, _scopeId3));
                              _push4(` ${ssrInterpolate(unref(t)("orders.actions.viewSale"))}`);
                            } else {
                              return [
                                createVNode(_component_Icon, {
                                  name: "lucide:receipt",
                                  class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
                                }),
                                createTextVNode(" " + toDisplayString(unref(t)("orders.actions.viewSale")), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                      } else {
                        return [
                          createVNode(_component_UiButton, { variant: "secondary" }, {
                            default: withCtx(() => [
                              createVNode(_component_Icon, {
                                name: "lucide:receipt",
                                class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
                              }),
                              createTextVNode(" " + toDisplayString(unref(t)("orders.actions.viewSale")), 1)
                            ]),
                            _: 1
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent2, _scopeId));
                }
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              unref(selectedOrder) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "space-y-5"
              }, [
                createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gray-50 p-4" }, [
                  createVNode("div", null, [
                    createVNode("p", { class: "font-semibold text-gray-900" }, toDisplayString(unref(selectedOrder).customerName), 1),
                    createVNode("p", {
                      class: "text-sm text-gray-500",
                      dir: "ltr"
                    }, toDisplayString(unref(selectedOrder).phone), 1),
                    unref(selectedOrder).note ? (openBlock(), createBlock("p", {
                      key: 0,
                      class: "mt-1 text-sm italic text-gray-600"
                    }, " «" + toDisplayString(unref(selectedOrder).note) + "» ", 1)) : createCommentVNode("", true)
                  ]),
                  createVNode(_component_AdminWhatsAppButton, {
                    phone: unref(selectedOrder).phone,
                    message: waMessage(unref(selectedOrder)),
                    size: "md",
                    label: ""
                  }, null, 8, ["phone", "message"])
                ]),
                createVNode("div", { class: "overflow-hidden rounded-xl border border-gray-100" }, [
                  createVNode("table", { class: "w-full text-sm" }, [
                    createVNode("thead", null, [
                      createVNode("tr", { class: "bg-gray-50/60 text-xs uppercase text-gray-500" }, [
                        createVNode("th", { class: "px-3 py-2 font-medium ltr:text-left rtl:text-right" }, toDisplayString(unref(t)("orders.table.product")), 1),
                        createVNode("th", { class: "px-3 py-2 font-medium ltr:text-right rtl:text-left" }, toDisplayString(unref(t)("orders.table.qty")), 1),
                        createVNode("th", { class: "px-3 py-2 font-medium ltr:text-right rtl:text-left" }, toDisplayString(unref(t)("orders.table.price")), 1),
                        createVNode("th", { class: "px-3 py-2 font-medium ltr:text-right rtl:text-left" }, toDisplayString(unref(t)("orders.table.lineTotal")), 1)
                      ])
                    ]),
                    createVNode("tbody", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(selectedOrder).items, (item) => {
                        return openBlock(), createBlock("tr", {
                          key: item.id,
                          class: "border-t border-gray-50"
                        }, [
                          createVNode("td", { class: "px-3 py-2" }, [
                            createTextVNode(toDisplayString(item.productName) + " ", 1),
                            item.variantName ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "text-gray-500"
                            }, "· " + toDisplayString(item.variantName), 1)) : createCommentVNode("", true)
                          ]),
                          createVNode("td", { class: "px-3 py-2 ltr:text-right rtl:text-left" }, toDisplayString(item.quantity), 1),
                          createVNode("td", { class: "px-3 py-2 ltr:text-right rtl:text-left" }, toDisplayString(fmt(item.unitPrice)), 1),
                          createVNode("td", { class: "px-3 py-2 font-medium ltr:text-right rtl:text-left" }, toDisplayString(fmt(item.lineTotal)), 1)
                        ]);
                      }), 128))
                    ]),
                    createVNode("tfoot", null, [
                      createVNode("tr", { class: "border-t border-gray-100 bg-gray-50/60" }, [
                        createVNode("td", {
                          colspan: "3",
                          class: "px-3 py-2 font-semibold ltr:text-right rtl:text-left"
                        }, toDisplayString(unref(t)("orders.table.total")), 1),
                        createVNode("td", { class: "px-3 py-2 font-bold ltr:text-right rtl:text-left" }, toDisplayString(fmt(unref(selectedOrder).totalAmount)), 1)
                      ])
                    ])
                  ])
                ]),
                unref(canEdit) ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "flex flex-wrap items-center justify-end gap-2"
                }, [
                  !unref(selectedOrder).saleId ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                    unref(selectedOrder).status === "new" ? (openBlock(), createBlock(_component_UiButton, {
                      key: 0,
                      variant: "outline",
                      loading: unref(actionLoading),
                      onClick: ($event) => setStatus(unref(selectedOrder), "cancelled")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("orders.actions.cancel")), 1)
                      ]),
                      _: 1
                    }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                    unref(selectedOrder).status === "confirmed" ? (openBlock(), createBlock(_component_UiButton, {
                      key: 1,
                      variant: "outline",
                      loading: unref(actionLoading),
                      onClick: ($event) => setStatus(unref(selectedOrder), "cancelled")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("orders.actions.cancelRestock")), 1)
                      ]),
                      _: 1
                    }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                    unref(selectedOrder).status === "new" ? (openBlock(), createBlock(_component_UiButton, {
                      key: 2,
                      loading: unref(actionLoading),
                      onClick: ($event) => setStatus(unref(selectedOrder), "confirmed")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("orders.actions.confirm")), 1)
                      ]),
                      _: 1
                    }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                    unref(selectedOrder).status === "confirmed" ? (openBlock(), createBlock(_component_UiButton, {
                      key: 3,
                      loading: unref(actionLoading),
                      onClick: ($event) => setStatus(unref(selectedOrder), "delivered")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("orders.actions.deliver")), 1)
                      ]),
                      _: 1
                    }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                    ["confirmed", "delivered"].includes(unref(selectedOrder).status) ? (openBlock(), createBlock(_component_UiButton, {
                      key: 4,
                      variant: "secondary",
                      loading: unref(actionLoading),
                      onClick: ($event) => convertToSale(unref(selectedOrder))
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          name: "lucide:receipt",
                          class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
                        }),
                        createTextVNode(" " + toDisplayString(unref(t)("orders.actions.convert")), 1)
                      ]),
                      _: 1
                    }, 8, ["loading", "onClick"])) : createCommentVNode("", true)
                  ], 64)) : (openBlock(), createBlock(_component_NuxtLink, {
                    key: 1,
                    to: `/admin/sales/${unref(selectedOrder).saleId}`
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_UiButton, { variant: "secondary" }, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: "lucide:receipt",
                            class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
                          }),
                          createTextVNode(" " + toDisplayString(unref(t)("orders.actions.viewSale")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["to"]))
                ])) : createCommentVNode("", true)
              ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/orders/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BT1B2A7u.mjs.map

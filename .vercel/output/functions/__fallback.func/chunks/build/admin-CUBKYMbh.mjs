import { _ as __nuxt_component_0$1 } from './nuxt-link-CKeP9Dwu.mjs';
import { l as useUserSession, a as useI18n, u as useHead, c as useRoute, f as useRouter, g as useSettings, e as useFetch, _ as __nuxt_component_0$1$1 } from './server.mjs';
import { defineComponent, unref, mergeProps, computed, withCtx, createVNode, createBlock, createCommentVNode, toDisplayString, openBlock, ref, createTextVNode, nextTick, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderTeleport } from 'vue/server-renderer';
import { u as useAuth } from './useAuth-R0TTiTcO.mjs';
import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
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
  __name: "AppSidebar",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const route = useRoute();
    useRouter();
    const { user, isAdmin, canEdit } = useAuth();
    const { settings } = useSettings();
    const { data: ordersData } = useFetch("/api/orders", {
      key: "sidebar-orders-count",
      query: { status: "new" },
      lazy: true,
      server: false
    }, "$dHIMTXcHCr");
    const newOrdersCount = computed(() => ordersData.value?.counts?.new || 0);
    const navigation = computed(() => {
      const items = [
        { name: t("nav.dashboard"), href: "/admin", icon: "lucide:layout-dashboard" },
        { name: t("nav.scan"), href: "/admin/stock/scan", icon: "lucide:scan-barcode" },
        { name: t("nav.products"), href: "/admin/products", icon: "lucide:package" },
        { name: t("nav.categories"), href: "/admin/categories", icon: "lucide:folder-tree" },
        { name: t("nav.suppliers"), href: "/admin/suppliers", icon: "lucide:truck" },
        { name: t("nav.movements"), href: "/admin/movements", icon: "lucide:arrow-left-right" },
        { name: t("nav.orders"), href: "/admin/orders", icon: "lucide:shopping-bag", badge: newOrdersCount.value },
        { name: t("nav.sales"), href: "/admin/sales", icon: "lucide:receipt" },
        { name: t("nav.credit"), href: "/admin/credit", icon: "lucide:credit-card" },
        { name: t("nav.expenses"), href: "/admin/expenses", icon: "lucide:wallet" },
        { name: t("nav.finance"), href: "/admin/finance", icon: "lucide:chart-line" }
      ];
      if (canEdit?.value) {
        items.splice(7, 0, { name: t("nav.reparations"), href: "/admin/reparations", icon: "lucide:wrench" });
      }
      return items;
    });
    const secondaryNavigation = computed(() => {
      const items = [
        { name: t("nav.taxes"), href: "/admin/taxes", icon: "lucide:percent" },
        { name: t("nav.zakat"), href: "/admin/zakat", icon: "lucide:coins" },
        { name: t("nav.settings"), href: "/admin/settings", icon: "lucide:settings" }
      ];
      if (isAdmin.value) {
        items.unshift({ name: t("nav.users"), href: "/admin/users", icon: "lucide:users" });
      }
      return items;
    });
    function isActive(href) {
      if (href === "/admin") {
        return route.path === "/admin";
      }
      return route.path.startsWith(href);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      const _component_Icon = __nuxt_component_0$1$1;
      _push(`<aside${ssrRenderAttrs(mergeProps({ class: "flex w-64 flex-col border-gray-200 bg-white ltr:border-r rtl:border-l" }, _attrs))}><div class="flex h-16 items-center gap-2.5 border-b border-gray-100 px-5"><img${ssrRenderAttr("src", unref(settings)?.logoUrl || "/branding/logo-small.webp")}${ssrRenderAttr("alt", unref(settings)?.businessName || "Atlas")} class="h-9 w-auto shrink-0">`);
      if (unref(settings)?.showSiteName) {
        _push(`<span class="truncate text-sm font-bold tracking-tight text-gray-900">${ssrInterpolate(unref(settings)?.businessName)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><nav class="flex flex-1 flex-col gap-1 overflow-y-auto p-4"><div class="flex flex-col gap-1"><!--[-->`);
      ssrRenderList(unref(navigation), (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.name,
          to: item.href,
          class: ["group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200", [
            isActive(item.href) ? "bg-primary-50 text-primary-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          ]]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: item.icon,
                class: [
                  "h-4.5 w-4.5 shrink-0 transition-colors",
                  isActive(item.href) ? "text-primary-600" : "text-gray-400 group-hover:text-gray-600"
                ]
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(item.name)}</span>`);
              if (item.badge) {
                _push2(`<span class="ltr:ml-auto rtl:mr-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-600 px-1.5 text-[10px] font-bold text-white"${_scopeId}>${ssrInterpolate(item.badge > 99 ? "99+" : item.badge)}</span>`);
              } else if (isActive(item.href)) {
                _push2(`<div class="ltr:ml-auto rtl:mr-auto h-1.5 w-1.5 rounded-full bg-primary-600"${_scopeId}></div>`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode(_component_Icon, {
                  name: item.icon,
                  class: [
                    "h-4.5 w-4.5 shrink-0 transition-colors",
                    isActive(item.href) ? "text-primary-600" : "text-gray-400 group-hover:text-gray-600"
                  ]
                }, null, 8, ["name", "class"]),
                createVNode("span", null, toDisplayString(item.name), 1),
                item.badge ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "ltr:ml-auto rtl:mr-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-600 px-1.5 text-[10px] font-bold text-white"
                }, toDisplayString(item.badge > 99 ? "99+" : item.badge), 1)) : isActive(item.href) ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "ltr:ml-auto rtl:mr-auto h-1.5 w-1.5 rounded-full bg-primary-600"
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div><div class="my-4 h-px bg-gray-100"></div><div class="flex flex-col gap-1"><p class="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">${ssrInterpolate(unref(t)("nav.system"))}</p><!--[-->`);
      ssrRenderList(unref(secondaryNavigation), (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.name,
          to: item.href,
          class: ["group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200", [
            isActive(item.href) ? "bg-primary-50 text-primary-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          ]]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: item.icon,
                class: [
                  "h-4.5 w-4.5 shrink-0 transition-colors",
                  isActive(item.href) ? "text-primary-600" : "text-gray-400 group-hover:text-gray-600"
                ]
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(item.name)}</span>`);
            } else {
              return [
                createVNode(_component_Icon, {
                  name: item.icon,
                  class: [
                    "h-4.5 w-4.5 shrink-0 transition-colors",
                    isActive(item.href) ? "text-primary-600" : "text-gray-400 group-hover:text-gray-600"
                  ]
                }, null, 8, ["name", "class"]),
                createVNode("span", null, toDisplayString(item.name), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div><div class="flex-1"></div><div class="mt-4 rounded-xl border border-gray-100 bg-gray-50/50 p-3"><div class="flex items-center gap-3"><div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:user",
        class: "h-4 w-4 text-gray-600"
      }, null, _parent));
      _push(`</div><div class="flex-1 min-w-0"><p class="truncate text-sm font-semibold text-gray-900">${ssrInterpolate(unref(user)?.name || "User")}</p><p class="truncate text-xs text-gray-500">${ssrInterpolate(unref(user)?.email)}</p></div><button class="text-gray-400 hover:text-gray-600 transition-colors" title="Sign out">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:log-out",
        class: "h-4 w-4"
      }, null, _parent));
      _push(`</button></div></div></nav></aside>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppSidebar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_0 = Object.assign(_sfc_main$2, { __name: "AppSidebar" });
const notifications = ref([]);
const readGeneratedIds = ref(/* @__PURE__ */ new Set());
function useNotifications() {
  const { t } = useI18n();
  const { data: products, refresh: refreshProducts } = useFetch(
    "/api/products",
    {
      key: "notifications-products",
      lazy: true
    },
    "$Zkxe5Hsvrm"
  );
  const generatedNotifications = computed(() => {
    const alerts = [];
    if (products.value) {
      for (const product of products.value) {
        if (product.stockQuantity !== null && product.stockMin !== null) {
          if (product.stockQuantity <= 0) {
            const id = `out-of-stock-${product.id}`;
            alerts.push({
              id,
              type: "error",
              title: t("notifications.out_of_stock"),
              description: t("notifications.out_of_stock_desc", { name: product.name }),
              href: `/admin/products/${product.id}`,
              read: readGeneratedIds.value.has(id),
              createdAt: /* @__PURE__ */ new Date()
            });
          } else if (product.stockQuantity <= product.stockMin) {
            const id = `low-stock-${product.id}`;
            alerts.push({
              id,
              type: "warning",
              title: t("notifications.low_stock"),
              description: t("notifications.low_stock_desc", { name: product.name, quantity: product.stockQuantity, min: product.stockMin }),
              href: `/admin/products/${product.id}`,
              read: readGeneratedIds.value.has(id),
              createdAt: /* @__PURE__ */ new Date()
            });
          }
        }
        if (product.variants) {
          for (const variant of product.variants) {
            if (variant.stockQuantity !== null && variant.stockMin !== null) {
              if (variant.stockQuantity <= 0) {
                const id = `out-of-stock-variant-${variant.id}`;
                alerts.push({
                  id,
                  type: "error",
                  title: t("notifications.out_of_stock"),
                  description: t("notifications.out_of_stock_desc", { name: `${product.name} - ${variant.name}` }),
                  href: `/admin/products/${product.id}`,
                  read: readGeneratedIds.value.has(id),
                  createdAt: /* @__PURE__ */ new Date()
                });
              } else if (variant.stockQuantity <= variant.stockMin) {
                const id = `low-stock-variant-${variant.id}`;
                alerts.push({
                  id,
                  type: "warning",
                  title: t("notifications.low_stock"),
                  description: t("notifications.low_stock_desc_variant", { name: `${product.name} - ${variant.name}`, quantity: variant.stockQuantity }),
                  href: `/admin/products/${product.id}`,
                  read: readGeneratedIds.value.has(id),
                  createdAt: /* @__PURE__ */ new Date()
                });
              }
            }
          }
        }
      }
    }
    return alerts;
  });
  const allNotifications = computed(() => {
    const combined = [...generatedNotifications.value, ...notifications.value];
    return combined.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  });
  const unreadCount = computed(() => {
    return allNotifications.value.filter((n) => !n.read).length;
  });
  function addNotification(notification) {
    notifications.value.unshift({
      ...notification,
      id: `manual-${Date.now()}`,
      read: false,
      createdAt: /* @__PURE__ */ new Date()
    });
  }
  function markAsRead(id) {
    const notification = notifications.value.find((n) => n.id === id);
    if (notification) {
      notification.read = true;
    }
    readGeneratedIds.value.add(id);
  }
  function markAllAsRead() {
    notifications.value.forEach((n) => {
      n.read = true;
    });
    generatedNotifications.value.forEach((n) => {
      readGeneratedIds.value.add(n.id);
    });
  }
  function removeNotification(id) {
    const index = notifications.value.findIndex((n) => n.id === id);
    if (index !== -1) {
      notifications.value.splice(index, 1);
    }
  }
  function clearAll() {
    notifications.value = [];
  }
  return {
    notifications: allNotifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
    refresh: refreshProducts
  };
}
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AppHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const route = useRoute();
    useRouter();
    const { notifications: notifications2, unreadCount } = useNotifications();
    const isNotificationsOpen = ref(false);
    function toggleNotifications() {
      isNotificationsOpen.value = !isNotificationsOpen.value;
    }
    function closeNotifications() {
      isNotificationsOpen.value = false;
    }
    const breadcrumbs = computed(() => {
      const path = route.path;
      if (path === "/admin") {
        return [{ name: t("nav.dashboard"), href: "/admin", icon: "lucide:layout-dashboard" }];
      }
      const segments = path.split("/").filter(Boolean).slice(1);
      const crumbs = [
        { name: t("nav.dashboard"), href: "/admin", icon: "lucide:home" }
      ];
      let currentPath = "/admin";
      for (const segment of segments) {
        currentPath += `/${segment}`;
        const translationKey = `nav.${segment}`;
        const translated = t(translationKey);
        const name = translated !== translationKey ? translated : segment.charAt(0).toUpperCase() + segment.slice(1);
        crumbs.push({ name, href: currentPath });
      }
      return crumbs;
    });
    const isSearchOpen = ref(false);
    const searchQuery = ref("");
    ref(false);
    ref([]);
    const { data: products } = useFetch("/api/products", "$DTxjhnmGUM");
    const { data: suppliers } = useFetch("/api/suppliers", "$2Lxwm0elCW");
    const { data: categories } = useFetch("/api/categories", "$urwoEdkhk1");
    const filteredResults = computed(() => {
      const query = searchQuery.value.toLowerCase().trim();
      if (!query) return [];
      const results = [];
      if (products.value) {
        for (const product of products.value) {
          if (product.name.toLowerCase().includes(query) || product.sku?.toLowerCase().includes(query) || product.description?.toLowerCase().includes(query)) {
            results.push({
              type: "product",
              id: product.id,
              name: product.name,
              description: product.sku ? `SKU: ${product.sku}` : void 0,
              href: `/admin/products/${product.id}`,
              icon: "lucide:package"
            });
          }
          if (product.variants) {
            for (const variant of product.variants) {
              if (variant.name.toLowerCase().includes(query) || variant.sku?.toLowerCase().includes(query)) {
                results.push({
                  type: "product",
                  id: product.id,
                  name: `${product.name} - ${variant.name}`,
                  description: variant.sku ? `SKU: ${variant.sku}` : void 0,
                  href: `/admin/products/${product.id}`,
                  icon: "lucide:package"
                });
              }
            }
          }
        }
      }
      if (suppliers.value) {
        for (const supplier of suppliers.value) {
          if (supplier.name.toLowerCase().includes(query) || supplier.email?.toLowerCase().includes(query) || supplier.phone?.toLowerCase().includes(query)) {
            results.push({
              type: "supplier",
              id: supplier.id,
              name: supplier.name,
              description: supplier.email || void 0,
              href: "/admin/suppliers",
              icon: "lucide:truck"
            });
          }
        }
      }
      if (categories.value) {
        for (const category of categories.value) {
          if (category.name.toLowerCase().includes(query) || category.description?.toLowerCase().includes(query)) {
            results.push({
              type: "category",
              id: category.id,
              name: category.name,
              description: category.description || void 0,
              href: "/admin/categories",
              icon: "lucide:folder"
            });
          }
        }
      }
      return results.slice(0, 10);
    });
    function toggleSearch() {
      isSearchOpen.value = !isSearchOpen.value;
      if (isSearchOpen.value) {
        searchQuery.value = "";
        nextTick(() => {
          (void 0).getElementById("global-search")?.focus();
        });
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1$1;
      const _component_NuxtLink = __nuxt_component_0$1;
      const _component_UiButton = __nuxt_component_2;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "sticky top-0 z-40 flex h-16 items-center justify-between border-b border-gray-200 bg-white/80 backdrop-blur-md px-6 transition-all" }, _attrs))}><nav class="flex items-center gap-2 text-sm"><!--[-->`);
      ssrRenderList(unref(breadcrumbs), (crumb, index) => {
        _push(`<!--[-->`);
        if (index > 0) {
          _push(ssrRenderComponent(_component_Icon, {
            name: unref(locale) === "ar" ? "lucide:chevron-left" : "lucide:chevron-right",
            class: "h-4 w-4 text-gray-400"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: crumb.href,
          class: [
            "flex items-center gap-1.5 rounded-md px-2 py-1 transition-colors",
            index === unref(breadcrumbs).length - 1 ? "font-semibold text-gray-900 bg-gray-100/50" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
          ]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              if (crumb.icon) {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: crumb.icon,
                  class: "h-4 w-4"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span${_scopeId}>${ssrInterpolate(crumb.name)}</span>`);
            } else {
              return [
                crumb.icon ? (openBlock(), createBlock(_component_Icon, {
                  key: 0,
                  name: crumb.icon,
                  class: "h-4 w-4"
                }, null, 8, ["name"])) : createCommentVNode("", true),
                createVNode("span", null, toDisplayString(crumb.name), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`<!--]-->`);
      });
      _push(`<!--]--></nav><div class="flex items-center gap-3">`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "ghost",
        size: "icon",
        onClick: toggleSearch,
        "aria-label": "Search",
        class: "text-gray-500 hover:text-gray-900"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:search",
              class: "h-5 w-5"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:search",
                class: "h-5 w-5"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="relative" data-notifications-container>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "ghost",
        size: "icon",
        "aria-label": "Notifications",
        class: "relative text-gray-500 hover:text-gray-900",
        onClick: toggleNotifications
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:bell",
              class: "h-5 w-5"
            }, null, _parent2, _scopeId));
            if (unref(unreadCount) > 0) {
              _push2(`<span class="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white"${_scopeId}>${ssrInterpolate(unref(unreadCount) > 9 ? "9+" : unref(unreadCount))}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:bell",
                class: "h-5 w-5"
              }),
              unref(unreadCount) > 0 ? (openBlock(), createBlock("span", {
                key: 0,
                class: "absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white"
              }, toDisplayString(unref(unreadCount) > 9 ? "9+" : unref(unreadCount)), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(isNotificationsOpen)) {
        _push(`<div class="absolute right-0 top-full mt-2 w-80 origin-top-right rounded-xl border border-gray-200 bg-white shadow-lg z-50"><div class="flex items-center justify-between border-b border-gray-100 px-4 py-3"><h3 class="font-semibold text-gray-900">${ssrInterpolate(unref(t)("app.notifications"))}</h3>`);
        if (unref(unreadCount) > 0) {
          _push(`<button class="text-xs text-primary-600 hover:text-primary-700 font-medium">${ssrInterpolate(unref(t)("app.mark_all_read"))}</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="max-h-80 overflow-y-auto">`);
        if (unref(notifications2).length > 0) {
          _push(`<!--[-->`);
          ssrRenderList(unref(notifications2).slice(0, 10), (notification) => {
            _push(`<button class="${ssrRenderClass([{ "bg-primary-50/50": !notification.read }, "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50"])}"><div class="${ssrRenderClass([{
              "bg-red-100 text-red-600": notification.type === "error",
              "bg-amber-100 text-amber-600": notification.type === "warning",
              "bg-blue-100 text-blue-600": notification.type === "info",
              "bg-green-100 text-green-600": notification.type === "success"
            }, "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"])}">`);
            _push(ssrRenderComponent(_component_Icon, {
              name: notification.type === "error" ? "lucide:alert-circle" : notification.type === "warning" ? "lucide:alert-triangle" : notification.type === "success" ? "lucide:check-circle" : "lucide:info",
              class: "h-4 w-4"
            }, null, _parent));
            _push(`</div><div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-900 truncate">${ssrInterpolate(notification.title)}</p>`);
            if (notification.description) {
              _push(`<p class="text-xs text-gray-500 mt-0.5 line-clamp-2">${ssrInterpolate(notification.description)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
            if (!notification.read) {
              _push(`<div class="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary-500"></div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</button>`);
          });
          _push(`<!--]-->`);
        } else {
          _push(`<div class="flex flex-col items-center justify-center py-8 text-gray-400">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:bell-off",
            class: "h-8 w-8 mb-2"
          }, null, _parent));
          _push(`<p class="text-sm">${ssrInterpolate(unref(t)("app.no_notifications"))}</p></div>`);
        }
        _push(`</div>`);
        if (unref(notifications2).length > 0) {
          _push(`<div class="border-t border-gray-100 p-2">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/admin/movements",
            class: "flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900",
            onClick: closeNotifications
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("app.view_all_activity"))} `);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: unref(locale) === "ar" ? "lucide:arrow-left" : "lucide:arrow-right",
                  class: "h-4 w-4"
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("app.view_all_activity")) + " ", 1),
                  createVNode(_component_Icon, {
                    name: unref(locale) === "ar" ? "lucide:arrow-left" : "lucide:arrow-right",
                    class: "h-4 w-4"
                  }, null, 8, ["name"])
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mx-2 h-6 w-px bg-gray-200"></div><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/movements" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "outline",
              size: "sm",
              class: "gap-2"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:arrow-down",
                    class: "h-4 w-4 text-emerald-600"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span${_scopeId2}>${ssrInterpolate(unref(t)("stock.stock_in"))}</span>`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:arrow-down",
                      class: "h-4 w-4 text-emerald-600"
                    }),
                    createVNode("span", null, toDisplayString(unref(t)("stock.stock_in")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                variant: "outline",
                size: "sm",
                class: "gap-2"
              }, {
                default: withCtx(() => [
                  createVNode(_component_Icon, {
                    name: "lucide:arrow-down",
                    class: "h-4 w-4 text-emerald-600"
                  }),
                  createVNode("span", null, toDisplayString(unref(t)("stock.stock_in")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/movements" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "outline",
              size: "sm",
              class: "gap-2"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:arrow-up",
                    class: "h-4 w-4 text-red-600"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span${_scopeId2}>${ssrInterpolate(unref(t)("stock.stock_out"))}</span>`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:arrow-up",
                      class: "h-4 w-4 text-red-600"
                    }),
                    createVNode("span", null, toDisplayString(unref(t)("stock.stock_out")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                variant: "outline",
                size: "sm",
                class: "gap-2"
              }, {
                default: withCtx(() => [
                  createVNode(_component_Icon, {
                    name: "lucide:arrow-up",
                    class: "h-4 w-4 text-red-600"
                  }),
                  createVNode("span", null, toDisplayString(unref(t)("stock.stock_out")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/products" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiButton, {
              variant: "primary",
              size: "sm",
              class: "gap-2 shadow-md shadow-primary-500/20"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:plus",
                    class: "h-4 w-4"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span${_scopeId2}>${ssrInterpolate(unref(t)("products.add_product"))}</span>`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "lucide:plus",
                      class: "h-4 w-4"
                    }),
                    createVNode("span", null, toDisplayString(unref(t)("products.add_product")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UiButton, {
                variant: "primary",
                size: "sm",
                class: "gap-2 shadow-md shadow-primary-500/20"
              }, {
                default: withCtx(() => [
                  createVNode(_component_Icon, {
                    name: "lucide:plus",
                    class: "h-4 w-4"
                  }),
                  createVNode("span", null, toDisplayString(unref(t)("products.add_product")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(isSearchOpen)) {
          _push2(`<div class="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]"><div class="absolute inset-0 bg-gray-950/40 backdrop-blur-[2px]"></div><div class="relative z-10 w-full max-w-lg rounded-xl border border-gray-200 bg-white p-2 shadow-2xl animate-in fade-in zoom-in-95 duration-200"><div class="flex items-center gap-3 px-3 py-2">`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:search",
            class: "h-5 w-5 shrink-0 text-gray-400"
          }, null, _parent));
          _push2(`<input id="global-search"${ssrRenderAttr("value", unref(searchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("app.search_placeholder"))} class="h-10 flex-1 bg-transparent text-base outline-none placeholder:text-gray-400"><kbd class="hidden h-6 items-center rounded border border-gray-200 bg-gray-50 px-2 font-mono text-[10px] font-medium text-gray-500 sm:flex"> ESC </kbd></div>`);
          if (unref(searchQuery) && unref(filteredResults).length > 0) {
            _push2(`<div class="mt-2 border-t border-gray-100 pt-2"><p class="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">${ssrInterpolate(unref(t)("app.results"))} (${ssrInterpolate(unref(filteredResults).length)}) </p><div class="flex flex-col p-2 max-h-64 overflow-y-auto"><!--[-->`);
            ssrRenderList(unref(filteredResults), (result) => {
              _push2(`<button class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors text-left w-full"><div class="${ssrRenderClass([{
                "bg-blue-100 text-blue-600": result.type === "product",
                "bg-green-100 text-green-600": result.type === "supplier",
                "bg-purple-100 text-purple-600": result.type === "category"
              }, "flex h-8 w-8 items-center justify-center rounded-md text-gray-500"])}">`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: result.icon,
                class: "h-4 w-4"
              }, null, _parent));
              _push2(`</div><div class="flex-1 min-w-0"><p class="font-medium truncate">${ssrInterpolate(result.name)}</p>`);
              if (result.description) {
                _push2(`<p class="text-xs text-gray-400 truncate">${ssrInterpolate(result.description)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><span class="${ssrRenderClass([{
                "bg-blue-100 text-blue-600": result.type === "product",
                "bg-green-100 text-green-600": result.type === "supplier",
                "bg-purple-100 text-purple-600": result.type === "category"
              }, "text-[10px] font-medium uppercase px-2 py-0.5 rounded-full"])}">${ssrInterpolate(unref(t)(`app.${result.type}`))}</span></button>`);
            });
            _push2(`<!--]--></div></div>`);
          } else if (unref(searchQuery) && unref(filteredResults).length === 0) {
            _push2(`<div class="mt-2 border-t border-gray-100 pt-2"><div class="flex flex-col items-center justify-center py-8 text-gray-400">`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:search-x",
              class: "h-8 w-8 mb-2"
            }, null, _parent));
            _push2(`<p class="text-sm">${ssrInterpolate(unref(t)("app.no_results"))} &quot;${ssrInterpolate(unref(searchQuery))}&quot;</p></div></div>`);
          } else {
            _push2(`<div class="mt-2 border-t border-gray-100 pt-2"><p class="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">${ssrInterpolate(unref(t)("app.quick_links"))}</p><div class="flex flex-col p-2">`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/admin/products",
              class: "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors",
              onClick: ($event) => isSearchOpen.value = false
            }, {
              default: withCtx((_, _push3, _parent2, _scopeId) => {
                if (_push3) {
                  _push3(`<div class="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-gray-500"${_scopeId}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:package",
                    class: "h-4 w-4"
                  }, null, _parent2, _scopeId));
                  _push3(`</div><span${_scopeId}>${ssrInterpolate(unref(t)("nav.products"))}</span>`);
                } else {
                  return [
                    createVNode("div", { class: "flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-gray-500" }, [
                      createVNode(_component_Icon, {
                        name: "lucide:package",
                        class: "h-4 w-4"
                      })
                    ]),
                    createVNode("span", null, toDisplayString(unref(t)("nav.products")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/admin/movements",
              class: "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors",
              onClick: ($event) => isSearchOpen.value = false
            }, {
              default: withCtx((_, _push3, _parent2, _scopeId) => {
                if (_push3) {
                  _push3(`<div class="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-gray-500"${_scopeId}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:arrow-left-right",
                    class: "h-4 w-4"
                  }, null, _parent2, _scopeId));
                  _push3(`</div><span${_scopeId}>${ssrInterpolate(unref(t)("app.stock_movements"))}</span>`);
                } else {
                  return [
                    createVNode("div", { class: "flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-gray-500" }, [
                      createVNode(_component_Icon, {
                        name: "lucide:arrow-left-right",
                        class: "h-4 w-4"
                      })
                    ]),
                    createVNode("span", null, toDisplayString(unref(t)("app.stock_movements")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/admin/suppliers",
              class: "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors",
              onClick: ($event) => isSearchOpen.value = false
            }, {
              default: withCtx((_, _push3, _parent2, _scopeId) => {
                if (_push3) {
                  _push3(`<div class="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-gray-500"${_scopeId}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:truck",
                    class: "h-4 w-4"
                  }, null, _parent2, _scopeId));
                  _push3(`</div><span${_scopeId}>${ssrInterpolate(unref(t)("nav.suppliers"))}</span>`);
                } else {
                  return [
                    createVNode("div", { class: "flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-gray-500" }, [
                      createVNode(_component_Icon, {
                        name: "lucide:truck",
                        class: "h-4 w-4"
                      })
                    ]),
                    createVNode("span", null, toDisplayString(unref(t)("nav.suppliers")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push2(`</div></div>`);
          }
          _push2(`</div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`</header>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = Object.assign(_sfc_main$1, { __name: "AppHeader" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "admin",
  __ssrInlineRender: true,
  setup(__props) {
    const { loggedIn } = useUserSession();
    const { locale } = useI18n();
    useHead({
      htmlAttrs: {
        dir: () => locale.value === "ar" ? "rtl" : "ltr",
        lang: () => locale.value
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppSidebar = __nuxt_component_0;
      const _component_AppHeader = __nuxt_component_1;
      if (unref(loggedIn)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "layout-container flex h-screen overflow-hidden bg-gray-100" }, _attrs))}>`);
        _push(ssrRenderComponent(_component_AppSidebar, { class: "print:hidden" }, null, _parent));
        _push(`<div class="flex flex-1 flex-col overflow-hidden">`);
        _push(ssrRenderComponent(_component_AppHeader, { class: "print:hidden" }, null, _parent));
        _push(`<main class="flex-1 overflow-auto print:overflow-visible"><div class="mx-auto max-w-7xl px-4 py-5 print:max-w-none print:px-0 print:py-0">`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</div></main></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/admin.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=admin-CUBKYMbh.mjs.map

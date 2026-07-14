import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, f as useRouter, e as useFetch, u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withAsyncContext, reactive, watch, ref, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrRenderDynamicModel } from 'vue/server-renderer';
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

const inputClass = "h-10 w-full rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "database",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    useToast();
    const router = useRouter();
    const { data: status, refresh, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/settings/database",
      { key: "db-status" },
      "$y5M6Q1mgSi"
    )), __temp = await __temp, __restore(), __temp);
    const form = reactive({
      accountId: "",
      databaseId: "47c2b309-02a9-4350-a269-90c166a0323d",
      apiToken: ""
    });
    watch(
      status,
      (s) => {
        if (!s) return;
        form.accountId = s.accountId || form.accountId;
        form.databaseId = s.databaseId || form.databaseId;
      },
      { immediate: true }
    );
    const showToken = ref(false);
    const testing = ref(false);
    const testResult = ref(null);
    const envBlock = computed(
      () => `CLOUDFLARE_ACCOUNT_ID=${form.accountId || "<your-account-id>"}
CLOUDFLARE_D1_DATABASE_ID=${form.databaseId || "<your-database-id>"}
CLOUDFLARE_API_TOKEN=${form.apiToken ? "<the-token-you-just-tested>" : "<your-api-token>"}`
    );
    const copied = ref(false);
    useHead({ title: t("settings.database.title") });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = __nuxt_component_2;
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-3xl space-y-6" }, _attrs))}><div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "ghost",
        size: "icon",
        onClick: ($event) => unref(router).push("/admin/settings")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:arrow-left",
              class: "h-5 w-5 rtl:rotate-180"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:arrow-left",
                class: "h-5 w-5 rtl:rotate-180"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex-1"><h1 class="text-2xl font-semibold tracking-tight text-gray-900">${ssrInterpolate(unref(t)("settings.database.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("settings.database.subtitle"))}</p></div>`);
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
      _push(`</div><div class="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"><div class="flex flex-wrap items-center justify-between gap-3"><div><p class="text-xs font-semibold uppercase tracking-wide text-gray-500">${ssrInterpolate(unref(t)("settings.database.current"))}</p><p class="mt-1 flex items-center gap-2 text-sm font-medium text-gray-900"><span class="${ssrRenderClass([unref(status)?.reachable ? "bg-success-muted text-success" : "bg-destructive-muted text-destructive", "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"])}"><span class="${ssrRenderClass([unref(status)?.reachable ? "bg-success" : "bg-destructive", "h-1.5 w-1.5 rounded-full"])}"></span> ${ssrInterpolate(unref(status)?.reachable ? unref(t)("settings.database.connected") : unref(t)("settings.database.unreachable"))}</span> ${ssrInterpolate(unref(status)?.driver === "http" ? unref(t)("settings.database.driverHttp") : unref(t)("settings.database.driverBinding"))}</p></div><dl class="flex gap-6 text-sm"><div><dt class="text-xs text-gray-500">${ssrInterpolate(unref(t)("settings.database.tables"))}</dt><dd class="font-mono font-semibold text-gray-900">${ssrInterpolate(unref(status)?.tables ?? "—")}</dd></div><div><dt class="text-xs text-gray-500">${ssrInterpolate(unref(t)("settings.database.products"))}</dt><dd class="font-mono font-semibold text-gray-900">${ssrInterpolate(unref(status)?.products ?? "—")}</dd></div></dl></div>`);
      if (unref(status)?.error) {
        _push(`<p class="mt-3 rounded-md bg-destructive-muted px-3 py-2 font-mono text-xs text-destructive">${ssrInterpolate(unref(status).error)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<p class="mt-3 text-xs leading-relaxed text-gray-500">${ssrInterpolate(unref(status)?.driver === "http" ? unref(t)("settings.database.driverHttpHelp") : unref(t)("settings.database.driverBindingHelp"))}</p></div><form class="space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"><div><h2 class="text-base font-semibold text-gray-900">${ssrInterpolate(unref(t)("settings.database.connectTitle"))}</h2><p class="mt-1 text-xs leading-relaxed text-gray-500">${ssrInterpolate(unref(t)("settings.database.connectHelp"))}</p></div><div class="grid gap-5 sm:grid-cols-2"><div><label class="mb-1.5 block text-sm font-medium text-gray-700" for="db-account">${ssrInterpolate(unref(t)("settings.database.accountId"))}</label><input id="db-account"${ssrRenderAttr("value", unref(form).accountId)} type="text" class="${ssrRenderClass([inputClass, "font-mono text-xs"])}" dir="ltr" autocomplete="off"></div><div><label class="mb-1.5 block text-sm font-medium text-gray-700" for="db-id">${ssrInterpolate(unref(t)("settings.database.databaseId"))}</label><input id="db-id"${ssrRenderAttr("value", unref(form).databaseId)} type="text" class="${ssrRenderClass([inputClass, "font-mono text-xs"])}" dir="ltr" autocomplete="off"></div><div class="sm:col-span-2"><label class="mb-1.5 block text-sm font-medium text-gray-700" for="db-token">${ssrInterpolate(unref(t)("settings.database.apiToken"))}</label><div class="relative"><input id="db-token"${ssrRenderDynamicModel(unref(showToken) ? "text" : "password", unref(form).apiToken, null)}${ssrRenderAttr("type", unref(showToken) ? "text" : "password")} class="${ssrRenderClass([inputClass, "font-mono text-xs ltr:pr-10 rtl:pl-10"])}" dir="ltr" autocomplete="new-password"${ssrRenderAttr("placeholder", unref(status)?.hasToken ? unref(t)("settings.database.tokenInEnv") : unref(t)("settings.database.tokenPlaceholder"))}><button type="button" class="absolute top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-600 ltr:right-2 rtl:left-2"${ssrRenderAttr("aria-label", unref(showToken) ? unref(t)("settings.storage.hideSecret") : unref(t)("settings.storage.showSecret"))}>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(showToken) ? "lucide:eye-off" : "lucide:eye",
        class: "h-4 w-4"
      }, null, _parent));
      _push(`</button></div><p class="mt-1 text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.database.apiTokenHelp"))}</p></div></div>`);
      if (unref(testResult)) {
        _push(`<div class="${ssrRenderClass([unref(testResult).success ? "bg-success-muted text-success" : "bg-destructive-muted text-destructive", "flex items-start gap-2 rounded-lg px-4 py-3 text-sm"])}" role="status">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: unref(testResult).success ? "lucide:check-circle" : "lucide:x-circle",
          class: "mt-0.5 h-4 w-4 shrink-0"
        }, null, _parent));
        _push(`<div><p class="font-semibold">${ssrInterpolate(unref(testResult).success ? unref(t)("settings.database.testOk") : unref(t)("settings.database.testFailed"))}</p>`);
        if (unref(testResult).success) {
          _push(`<p class="mt-0.5 text-xs">${ssrInterpolate(unref(t)("settings.database.testDetail", { tables: unref(testResult).tables, products: unref(testResult).products ?? 0 }))} `);
          if (unref(testResult).empty) {
            _push(`<!--[--> · ${ssrInterpolate(unref(t)("settings.database.testEmpty"))}<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(`</p>`);
        } else {
          _push(`<p class="mt-0.5 font-mono text-xs">`);
          if (unref(testResult).step) {
            _push(`<!--[-->[${ssrInterpolate(unref(testResult).step)}]<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(` ${ssrInterpolate(unref(testResult).error)}</p>`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex justify-end border-t border-gray-100 pt-4">`);
      _push(ssrRenderComponent(_component_UiButton, {
        type: "submit",
        loading: unref(testing)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:plug-zap",
              class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("settings.database.test"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:plug-zap",
                class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("settings.database.test")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></form><div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"><h2 class="text-base font-semibold text-gray-900">${ssrInterpolate(unref(t)("settings.database.applyTitle"))}</h2><p class="mt-1 text-xs leading-relaxed text-gray-500">${ssrInterpolate(unref(t)("settings.database.applyHelp"))}</p><div class="relative mt-3"><pre class="overflow-x-auto rounded-md bg-gray-900 px-4 py-3 font-mono text-xs leading-relaxed text-gray-100" dir="ltr">${ssrInterpolate(unref(envBlock))}</pre><button type="button" class="absolute top-2 flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20 ltr:right-2 rtl:left-2">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(copied) ? "lucide:check" : "lucide:copy",
        class: "h-3.5 w-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(copied) ? unref(t)("settings.database.copiedShort") : unref(t)("settings.database.copy"))}</button></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/settings/database.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=database-BCH6K-Ug.mjs.map

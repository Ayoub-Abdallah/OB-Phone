import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, f as useRouter, e as useFetch, u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withAsyncContext, reactive, computed, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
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
  __name: "storage",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const toast = useToast();
    const router = useRouter();
    const { data: raw, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/settings", {
      key: "settings-storage"
    }, "$Cn4mUcUwxc")), __temp = await __temp, __restore(), __temp);
    const form = reactive({
      accountId: raw.value?.r2AccountId || "",
      accessKeyId: raw.value?.r2AccessKeyId || "",
      secretAccessKey: "",
      // write-only; blank keeps the stored secret
      bucket: raw.value?.r2Bucket || "aquamon",
      endpoint: raw.value?.r2Endpoint || "https://b96c95269f419c7213e597e92db33af5.r2.cloudflarestorage.com/aquamon",
      publicUrl: raw.value?.r2PublicUrl || ""
    });
    const hasSecret = computed(() => raw.value?.r2HasSecret || false);
    const activeDriver = computed(
      () => raw.value?.r2AccessKeyId && raw.value?.r2Bucket && hasSecret.value ? "s3" : "blob"
    );
    const showSecret = ref(false);
    const saving = ref(false);
    const testing = ref(false);
    const testResult = ref(null);
    async function clearCredentials() {
      saving.value = true;
      try {
        await $fetch("/api/settings/storage", {
          method: "PUT",
          body: { accountId: "", accessKeyId: "", secretAccessKey: null, bucket: "", endpoint: "", publicUrl: form.publicUrl }
        });
        form.accountId = "";
        form.accessKeyId = "";
        form.secretAccessKey = "";
        form.bucket = "";
        form.endpoint = "";
        await refresh();
        toast.success(t("settings.storage.cleared"));
      } finally {
        saving.value = false;
      }
    }
    async function testConnection() {
      testing.value = true;
      testResult.value = null;
      try {
        testResult.value = await $fetch("/api/settings/storage/test", {
          method: "POST",
          body: {
            accountId: form.accountId,
            accessKeyId: form.accessKeyId,
            secretAccessKey: form.secretAccessKey || void 0,
            bucket: form.bucket,
            endpoint: form.endpoint
          }
        });
      } catch (e) {
        testResult.value = { success: false, error: e?.data?.message || String(e) };
      } finally {
        testing.value = false;
      }
    }
    useHead({ title: t("settings.storage.title") });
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
      _push(`<div class="flex-1"><h1 class="text-2xl font-semibold tracking-tight text-gray-900">${ssrInterpolate(unref(t)("settings.storage.title"))}</h1><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(unref(t)("settings.storage.subtitle"))}</p></div><span class="${ssrRenderClass([unref(activeDriver) === "s3" ? "bg-success-muted text-success" : "bg-gray-100 text-gray-600", "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"])}"><span class="${ssrRenderClass([unref(activeDriver) === "s3" ? "bg-success" : "bg-gray-400", "h-1.5 w-1.5 rounded-full"])}"></span> ${ssrInterpolate(unref(activeDriver) === "s3" ? unref(t)("settings.storage.driverS3") : unref(t)("settings.storage.driverLocal"))}</span></div><form class="space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"><div class="grid gap-5 sm:grid-cols-2"><div><label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-account">${ssrInterpolate(unref(t)("settings.storage.accountId"))}</label><input id="st-account"${ssrRenderAttr("value", unref(form).accountId)} type="text" class="${ssrRenderClass(inputClass)}" dir="ltr" autocomplete="off"></div><div><label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-bucket">${ssrInterpolate(unref(t)("settings.storage.bucket"))}</label><input id="st-bucket"${ssrRenderAttr("value", unref(form).bucket)} type="text" class="${ssrRenderClass(inputClass)}" dir="ltr" autocomplete="off" placeholder="aquamon"><p class="mt-1 text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.storage.locationHint"))}: WEUR</p></div><div><label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-key">${ssrInterpolate(unref(t)("settings.storage.accessKeyId"))}</label><input id="st-key"${ssrRenderAttr("value", unref(form).accessKeyId)} type="text" class="${ssrRenderClass([inputClass, "font-mono"])}" dir="ltr" autocomplete="off"></div><div><label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-secret">${ssrInterpolate(unref(t)("settings.storage.secret"))}</label><div class="relative"><input id="st-secret"${ssrRenderDynamicModel(unref(showSecret) ? "text" : "password", unref(form).secretAccessKey, null)}${ssrRenderAttr("type", unref(showSecret) ? "text" : "password")} class="${ssrRenderClass([inputClass, "font-mono ltr:pr-10 rtl:pl-10"])}" dir="ltr" autocomplete="new-password"${ssrRenderAttr("placeholder", unref(hasSecret) ? unref(t)("settings.storage.secretSaved") : unref(t)("settings.storage.secretPlaceholder"))}><button type="button" class="absolute top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-600 ltr:right-2 rtl:left-2"${ssrRenderAttr("aria-label", unref(showSecret) ? unref(t)("settings.storage.hideSecret") : unref(t)("settings.storage.showSecret"))}>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(showSecret) ? "lucide:eye-off" : "lucide:eye",
        class: "h-4 w-4"
      }, null, _parent));
      _push(`</button></div><p class="mt-1 text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.storage.secretHelp"))}</p></div><div class="sm:col-span-2"><label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-endpoint">${ssrInterpolate(unref(t)("settings.storage.endpoint"))}</label><input id="st-endpoint"${ssrRenderAttr("value", unref(form).endpoint)} type="url" class="${ssrRenderClass([inputClass, "font-mono text-xs"])}" dir="ltr" autocomplete="off"></div><div class="sm:col-span-2"><label class="mb-1.5 block text-sm font-medium text-gray-700" for="st-public">${ssrInterpolate(unref(t)("settings.storage.publicUrl"))}</label><input id="st-public"${ssrRenderAttr("value", unref(form).publicUrl)} type="url" class="${ssrRenderClass([inputClass, "font-mono text-xs"])}" dir="ltr" autocomplete="off" placeholder="https://media.example.com"><p class="mt-1 text-xs text-gray-400">${ssrInterpolate(unref(t)("settings.storage.publicUrlHelp"))}</p></div></div>`);
      if (unref(testResult)) {
        _push(`<div class="${ssrRenderClass([unref(testResult).success ? "bg-success-muted text-success" : "bg-destructive-muted text-destructive", "flex items-start gap-2 rounded-lg px-4 py-3 text-sm"])}" role="status">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: unref(testResult).success ? "lucide:check-circle" : "lucide:x-circle",
          class: "mt-0.5 h-4 w-4 shrink-0"
        }, null, _parent));
        _push(`<div><p class="font-semibold">${ssrInterpolate(unref(testResult).success ? unref(t)("settings.storage.testOk") : unref(t)("settings.storage.testFailed"))}</p>`);
        if (!unref(testResult).success) {
          _push(`<p class="mt-0.5 font-mono text-xs">`);
          if (unref(testResult).step) {
            _push(`<!--[-->[${ssrInterpolate(unref(testResult).step)}]<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(` ${ssrInterpolate(unref(testResult).error)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">`);
      _push(ssrRenderComponent(_component_UiButton, {
        type: "button",
        variant: "ghost",
        disabled: unref(saving),
        onClick: clearCredentials
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("settings.storage.clear"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("settings.storage.clear")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex gap-2">`);
      _push(ssrRenderComponent(_component_UiButton, {
        type: "button",
        variant: "outline",
        loading: unref(testing),
        onClick: testConnection
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:plug-zap",
              class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("settings.storage.test"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "lucide:plug-zap",
                class: "h-4 w-4 ltr:mr-1.5 rtl:ml-1.5"
              }),
              createTextVNode(" " + toDisplayString(unref(t)("settings.storage.test")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiButton, {
        type: "submit",
        loading: unref(saving)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("settings.storage.save"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("settings.storage.save")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></form><p class="text-xs leading-relaxed text-gray-400">${ssrInterpolate(unref(t)("settings.storage.fallbackNote"))}</p></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/settings/storage.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=storage-DzLjHKR-.mjs.map

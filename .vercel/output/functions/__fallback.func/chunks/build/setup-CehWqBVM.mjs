import { g as useSettings, f as useRouter, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_3 } from './Input-Bp6KAjVT.mjs';
import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { defineComponent, reactive, ref, mergeProps, unref, withCtx, createBlock, createCommentVNode, createTextVNode, openBlock, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { u as useAuth } from './useAuth-R0TTiTcO.mjs';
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
  __name: "setup",
  __ssrInlineRender: true,
  setup(__props) {
    useAuth();
    const { settings: brandSettings } = useSettings();
    useRouter();
    const form = reactive({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
    const error = ref("");
    const isLoading = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      const _component_UiInput = __nuxt_component_3;
      const _component_UiButton = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex items-center justify-center bg-gray-100 px-4" }, _attrs))}><div class="w-full max-w-md"><div class="bg-white rounded-lg shadow-md border border-gray-200 p-8"><div class="text-center mb-8"><div class="inline-flex items-center justify-center w-[180px] rounded-lg mb-[50px]"><img${ssrRenderAttr("src", unref(brandSettings)?.logoUrl || "/branding/logo-small.webp")} alt="" class="max-h-14 w-auto"></div><h1 class="text-2xl font-bold text-gray-900">Welcome to Atlas Inventory</h1><p class="text-sm text-gray-500 mt-2"> Create your administrator account to get started </p></div><form class="space-y-5">`);
      if (unref(error)) {
        _push(`<div class="p-3 rounded-md bg-red-50 border border-red-200"><p class="text-sm text-red-600 flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:alert-circle",
          class: "w-4 h-4"
        }, null, _parent));
        _push(` ${ssrInterpolate(unref(error))}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UiInput, {
        modelValue: unref(form).name,
        "onUpdate:modelValue": ($event) => unref(form).name = $event,
        label: "Full Name",
        placeholder: "John Doe",
        icon: "lucide:user",
        disabled: unref(isLoading)
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiInput, {
        modelValue: unref(form).email,
        "onUpdate:modelValue": ($event) => unref(form).email = $event,
        type: "email",
        label: "Email Address",
        placeholder: "admin@company.com",
        icon: "lucide:mail",
        disabled: unref(isLoading)
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiInput, {
        modelValue: unref(form).password,
        "onUpdate:modelValue": ($event) => unref(form).password = $event,
        type: "password",
        label: "Password",
        placeholder: "••••••••",
        icon: "lucide:lock",
        disabled: unref(isLoading)
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiInput, {
        modelValue: unref(form).confirmPassword,
        "onUpdate:modelValue": ($event) => unref(form).confirmPassword = $event,
        type: "password",
        label: "Confirm Password",
        placeholder: "••••••••",
        icon: "lucide:lock",
        disabled: unref(isLoading)
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiButton, {
        type: "submit",
        block: "",
        loading: unref(isLoading),
        disabled: unref(isLoading)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (!unref(isLoading)) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:rocket",
                class: "w-4 h-4 mr-2"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(` Create Admin Account `);
          } else {
            return [
              !unref(isLoading) ? (openBlock(), createBlock(_component_Icon, {
                key: 0,
                name: "lucide:rocket",
                class: "w-4 h-4 mr-2"
              })) : createCommentVNode("", true),
              createTextVNode(" Create Admin Account ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</form><p class="text-xs text-gray-400 text-center mt-6"> This will be the administrator account with full access to all features. </p></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/auth/setup.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=setup-CehWqBVM.mjs.map

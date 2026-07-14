import { _ as __nuxt_component_2 } from './Button-BMJ6Fmrr.mjs';
import { a as useI18n, c as useRoute, f as useRouter, e as useFetch, n as navigateTo, _ as __nuxt_component_0$1 } from './server.mjs';
import { _ as __nuxt_component_2$1 } from './ReparationForm-s0DLesLL.mjs';
import { defineComponent, withAsyncContext, mergeProps, unref, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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
import './Input-Bp6KAjVT.mjs';
import './Modal-BZU919_X.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "edit",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute();
    useRouter();
    useToast();
    const repId = route.params.id;
    const { data: reparation, pending } = ([__temp, __restore] = withAsyncContext(() => useFetch(`/api/reparations/${repId}`, "$xtIuXLSQcY")), __temp = await __temp, __restore(), __temp);
    if (!reparation.value) {
      navigateTo("/admin/reparations");
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = __nuxt_component_2;
      const _component_Icon = __nuxt_component_0$1;
      const _component_ReparationsReparationForm = __nuxt_component_2$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "ghost",
        size: "sm",
        onClick: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))(`/admin/reparations/${unref(repId)}`)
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
      _push(`<h1 class="text-2xl font-bold">${ssrInterpolate(unref(t)("reparations.edit"))}</h1></div>`);
      if (unref(pending)) {
        _push(`<div class="flex items-center justify-center py-12">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-8 w-8 text-primary-600 animate-spin"
        }, null, _parent));
        _push(`</div>`);
      } else if (unref(reparation)) {
        _push(ssrRenderComponent(_component_ReparationsReparationForm, {
          reparation: unref(reparation),
          "is-edit": true
        }, null, _parent));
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/reparations/[id]/edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=edit-BYVXYEog.mjs.map

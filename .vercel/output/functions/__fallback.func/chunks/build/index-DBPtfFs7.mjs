import { defineComponent, withAsyncContext, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { a as useI18n, e as useFetch } from './server.mjs';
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
    const { data: rows } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/returns", "$p1F1ul6_m3")), __temp = await __temp, __restore(), __temp);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center justify-between"><h1 class="text-2xl font-bold">${ssrInterpolate(unref(t)("returns.title"))}</h1></div><div><table class="w-full"><thead><tr class="border-b"><th class="py-2">ID</th><th class="py-2">Sale</th><th class="py-2">Type</th><th class="py-2">Amount</th><th class="py-2">Status</th><th class="py-2">Created</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(rows), (r) => {
        _push(`<tr class="border-b"><td class="py-2 font-mono">${ssrInterpolate(r.id)}</td><td class="py-2">${ssrInterpolate(r.saleId)}</td><td class="py-2">${ssrInterpolate(r.type)}</td><td class="py-2">${ssrInterpolate(r.totalAmount)}</td><td class="py-2">${ssrInterpolate(r.status)}</td><td class="py-2">${ssrInterpolate(new Date(r.createdAt * 1e3).toLocaleString())}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/returns/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DBPtfFs7.mjs.map

import { _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrRenderSlot } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DataTable",
  __ssrInlineRender: true,
  props: {
    columns: {},
    data: {},
    loading: { type: Boolean, default: false },
    emptyTitle: { default: "No data" },
    emptyDescription: { default: "No items found in this view." },
    emptyIcon: { default: "lucide:inbox" },
    hoverable: { type: Boolean, default: true }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm ring-1 ring-gray-900/5" }, _attrs))}><div class="overflow-x-auto"><table class="w-full text-left text-sm whitespace-nowrap"><thead class="bg-gray-50 border-b border-gray-200"><tr><!--[-->`);
      ssrRenderList(__props.columns, (column) => {
        _push(`<th class="${ssrRenderClass([[
          column.headerClass,
          column.width,
          column.align === "right" ? "text-right" : "text-left",
          column.align === "center" ? "text-center" : ""
        ], "h-9 px-4 text-xs font-semibold uppercase tracking-wide text-gray-500 select-none"])}"><div class="${ssrRenderClass([[
          column.align === "right" ? "justify-end" : "",
          column.align === "center" ? "justify-center" : ""
        ], "flex items-center gap-1.5 group cursor-pointer"])}"><span>${ssrInterpolate(column.label)}</span>`);
        if (column.sortable) {
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:arrow-up-down",
            class: "h-3 w-3 text-gray-300 transition-colors group-hover:text-gray-600"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></th>`);
      });
      _push(`<!--]--></tr></thead><tbody class="divide-y divide-gray-100 bg-white">`);
      if (__props.loading) {
        _push(`<tr><td${ssrRenderAttr("colspan", __props.columns.length)} class="h-32 text-center"><div class="flex flex-col items-center justify-center gap-3">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "h-5 w-5 animate-spin text-gray-900"
        }, null, _parent));
        _push(`<span class="text-xs font-medium text-gray-500 animate-pulse">Loading data...</span></div></td></tr>`);
      } else if (!__props.data.length) {
        _push(`<tr><td${ssrRenderAttr("colspan", __props.columns.length)} class="p-0">`);
        ssrRenderSlot(_ctx.$slots, "empty", {}, () => {
          _push(`<div class="flex flex-col items-center justify-center py-12 text-center bg-gray-50/30"><div class="rounded-full bg-gray-100 p-3 mb-3">`);
          _push(ssrRenderComponent(_component_Icon, {
            name: __props.emptyIcon,
            class: "h-5 w-5 text-gray-400"
          }, null, _parent));
          _push(`</div><h3 class="text-sm font-medium text-gray-900">${ssrInterpolate(__props.emptyTitle)}</h3><p class="mt-1 text-xs text-gray-500">${ssrInterpolate(__props.emptyDescription)}</p></div>`);
        }, _push, _parent);
        _push(`</td></tr>`);
      } else {
        _push(`<!--[-->`);
        ssrRenderList(__props.data, (item, index) => {
          _push(`<tr class="${ssrRenderClass([[__props.hoverable ? "hover:bg-gray-50" : ""], "group transition-colors duration-150 ease-in-out"])}"><!--[-->`);
          ssrRenderList(__props.columns, (column) => {
            _push(`<td class="${ssrRenderClass([[
              column.class,
              column.align === "right" ? "text-right" : "text-left",
              column.align === "center" ? "text-center" : ""
            ], "h-10 px-4 py-2 text-sm text-gray-600"])}">`);
            ssrRenderSlot(_ctx.$slots, column.key, {
              item,
              index
            }, () => {
              _push(`<span class="${ssrRenderClass({ "font-medium text-gray-900": index === 0 })}">${ssrInterpolate(item[column.key])}</span>`);
            }, _push, _parent);
            _push(`</td>`);
          });
          _push(`<!--]--></tr>`);
        });
        _push(`<!--]-->`);
      }
      _push(`</tbody></table></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/DataTable.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main, { __name: "UiDataTable" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=DataTable-BMq6H2RQ.mjs.map

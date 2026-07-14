import { _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderSlot, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "EmptyState",
  __ssrInlineRender: true,
  props: {
    title: {},
    description: {},
    compact: { type: Boolean, default: false },
    inline: { type: Boolean, default: false }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: [
          __props.inline ? "empty-state-inline" : __props.compact ? "empty-state-compact" : "empty-state"
        ]
      }, _attrs))}><div class="${ssrRenderClass([__props.compact ? "h-10 w-10" : "h-12 w-12", "empty-icon"])}">`);
      ssrRenderSlot(_ctx.$slots, "icon", {}, () => {
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:inbox",
          class: ["text-gray-400", __props.compact ? "h-5 w-5" : "h-6 w-6"]
        }, null, _parent));
      }, _push, _parent);
      _push(`</div><h3 class="empty-title">${ssrInterpolate(__props.title)}</h3>`);
      if (__props.description) {
        _push(`<p class="empty-description">${ssrInterpolate(__props.description)}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (_ctx.$slots.action) {
        _push(`<div class="mt-4">`);
        ssrRenderSlot(_ctx.$slots, "action", {}, null, _push, _parent);
        _push(`</div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/EmptyState.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_3 = Object.assign(_sfc_main, { __name: "UiEmptyState" });

export { __nuxt_component_3 as _ };
//# sourceMappingURL=EmptyState-Zgd62iW4.mjs.map

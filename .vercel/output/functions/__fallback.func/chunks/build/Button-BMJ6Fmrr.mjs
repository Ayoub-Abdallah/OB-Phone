import { _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';

const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Button",
  __ssrInlineRender: true,
  props: {
    variant: { default: "primary" },
    size: { default: "md" },
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    block: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const variantClasses = {
      primary: "bg-primary-600 text-white hover:bg-primary-700 shadow-sm",
      secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200/80",
      ghost: "hover:bg-gray-100 hover:text-gray-900",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm",
      outline: "border border-gray-200 bg-white hover:bg-gray-100 hover:text-gray-900",
      warning: "bg-orange-500 text-white hover:bg-orange-600 shadow-sm",
      danger: "bg-red-600 text-white hover:bg-red-700 shadow-sm"
    };
    const sizeClasses = {
      sm: "h-8 px-3 text-xs",
      md: "h-9 px-4 py-2 text-sm",
      lg: "h-10 px-8 text-base",
      icon: "h-9 w-9"
    };
    const classes = computed(() => {
      return [
        baseClasses,
        variantClasses[props.variant],
        sizeClasses[props.size],
        props.block ? "w-full" : ""
      ].join(" ");
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<button${ssrRenderAttrs(mergeProps({
        disabled: __props.disabled || __props.loading,
        class: unref(classes)
      }, _attrs))}>`);
      if (__props.loading) {
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          class: "mr-2 h-4 w-4 animate-spin"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</button>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Button.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main, { __name: "UiButton" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=Button-BMJ6Fmrr.mjs.map

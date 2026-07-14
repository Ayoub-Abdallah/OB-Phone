import { a as useI18n, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderComponent } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "QuantityStepper",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    min: { default: 1 },
    max: { default: 99 }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const { t } = useI18n();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "inline-flex h-11 items-center rounded-full border border-gray-200 bg-white font-store" }, _attrs))}><button type="button" class="flex h-full w-11 items-center justify-center rounded-full text-gray-600 transition-colors hover:text-ink disabled:opacity-30"${ssrIncludeBooleanAttr(__props.modelValue <= __props.min) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("store.cart.decrease"))}>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:minus",
        class: "h-4 w-4"
      }, null, _parent));
      _push(`</button><input${ssrRenderAttr("value", __props.modelValue)} type="number"${ssrRenderAttr("min", __props.min)}${ssrRenderAttr("max", __props.max)} inputmode="numeric" class="w-10 border-0 bg-transparent p-0 text-center text-sm font-semibold text-ink focus:outline-none focus:ring-0 [appearance:textfield] [&amp;::-webkit-inner-spin-button]:appearance-none [&amp;::-webkit-outer-spin-button]:appearance-none"${ssrRenderAttr("aria-label", unref(t)("store.cart.quantity"))}><button type="button" class="flex h-full w-11 items-center justify-center rounded-full text-gray-600 transition-colors hover:text-ink disabled:opacity-30"${ssrIncludeBooleanAttr(__props.modelValue >= __props.max) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("store.cart.increase"))}>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:plus",
        class: "h-4 w-4"
      }, null, _parent));
      _push(`</button></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/QuantityStepper.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main, { __name: "StoreQuantityStepper" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=QuantityStepper-LPoqIB6O.mjs.map

import { a as useI18n, g as useSettings, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, computed, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { u as useToast } from './useToast-isk-SqHT.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "CopyProductLink",
  __ssrInlineRender: true,
  props: {
    slug: {},
    published: { type: [Boolean, null] },
    size: { default: "sm" },
    label: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    useToast();
    const { settings } = useSettings();
    computed(() => {
      if (!props.slug) return null;
      const base = settings.value?.siteUrl?.replace(/\/$/, "") || "";
      return `${base}/product/${props.slug}`;
    });
    const canCopy = computed(() => !!props.slug && !!props.published);
    const copied = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: ["inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500", [
          __props.size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3 text-sm",
          unref(canCopy) ? "bg-gray-100 text-gray-700 hover:bg-gray-200" : "cursor-not-allowed bg-gray-50 text-gray-300"
        ]],
        disabled: !unref(canCopy),
        title: unref(canCopy) ? unref(t)("products.copyLink.title") : unref(t)("products.copyLink.unpublished")
      }, _attrs))}>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(copied) ? "lucide:check" : "lucide:link",
        class: [__props.size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4", unref(copied) ? "text-success" : ""]
      }, null, _parent));
      if (__props.label) {
        _push(`<span>${ssrInterpolate(unref(t)("products.copyLink.label"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/CopyProductLink.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_3 = Object.assign(_sfc_main, { __name: "AdminCopyProductLink" });

export { __nuxt_component_3 as _ };
//# sourceMappingURL=CopyProductLink-BBAAg2-o.mjs.map

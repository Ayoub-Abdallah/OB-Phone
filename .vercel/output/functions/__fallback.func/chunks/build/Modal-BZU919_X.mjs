import { _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, computed, watch, useSSRContext } from 'vue';
import { ssrRenderTeleport, ssrRenderClass, ssrInterpolate, ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Modal",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean, default: void 0 },
    show: { type: Boolean, default: void 0 },
    title: {},
    description: {},
    size: { default: "md" }
  },
  emits: ["update:open", "update:show", "close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isOpen = computed(() => props.open ?? props.show ?? false);
    const sizeClasses = computed(() => {
      const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl"
      };
      return sizes[props.size];
    });
    function close() {
      emit("update:open", false);
      emit("update:show", false);
      emit("close");
    }
    function handleKeydown(e) {
      if (e.key === "Escape") {
        close();
      }
    }
    watch(
      isOpen,
      (isOpenValue) => {
        if (isOpenValue) {
          (void 0).addEventListener("keydown", handleKeydown);
          (void 0).body.style.overflow = "hidden";
        } else {
          (void 0).removeEventListener("keydown", handleKeydown);
          (void 0).body.style.overflow = "";
        }
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      ssrRenderTeleport(_push, (_push2) => {
        if (isOpen.value) {
          _push2(`<div class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true"><div class="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity"></div>`);
          if (isOpen.value) {
            _push2(`<div class="${ssrRenderClass([sizeClasses.value, "relative z-10 w-full overflow-hidden rounded-lg bg-white shadow-2xl ring-1 ring-black/5 flex flex-col max-h-[90vh]"])}"><div class="flex items-start justify-between border-b border-gray-200 px-5 py-4 bg-white"><div class="pr-6"><h2 class="text-base font-semibold leading-6 text-gray-900 tracking-tight">${ssrInterpolate(__props.title)}</h2>`);
            if (__props.description) {
              _push2(`<p class="mt-1 text-xs text-gray-500">${ssrInterpolate(__props.description)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><button class="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-1" aria-label="Close">`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:x",
              class: "h-4 w-4"
            }, null, _parent));
            _push2(`</button></div><div class="px-5 py-5 overflow-y-auto">`);
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent);
            _push2(`</div>`);
            if (_ctx.$slots.footer) {
              _push2(`<div class="bg-gray-50 px-5 py-4 flex items-center justify-end gap-3 border-t border-gray-200">`);
              ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push2, _parent);
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`</div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Modal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main, { __name: "UiModal" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=Modal-BZU919_X.mjs.map

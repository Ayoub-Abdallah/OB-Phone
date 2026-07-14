import { _ as __nuxt_component_0 } from './nuxt-link-CKeP9Dwu.mjs';
import { a as useI18n, u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, ref, computed, watch, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderStyle, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const intervalError = "[nuxt] `setInterval` should not be used on the server. Consider wrapping it with an `onNuxtReady`, `onBeforeMount` or `onMounted` lifecycle hook, or ensure you only call it in the browser by checking `false`.";
const setInterval = () => {
  console.error(intervalError);
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "HeroBanner",
  __ssrInlineRender: true,
  props: {
    banner: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const current = ref(0);
    const paused = ref(false);
    const slides = computed(() => props.banner.slides);
    const isSingle = computed(() => props.banner.mode === "single");
    const fixedImage = computed(() => slides.value.find((s) => s.imageUrl)?.imageUrl || null);
    const activeSlide = computed(() => slides.value[current.value] || slides.value[0]);
    const reducedMotion = ref(false);
    let timer = null;
    const mounted = ref(/* @__PURE__ */ new Set([0]));
    watch(current, (i) => {
      mounted.value.add(i);
      mounted.value = new Set(mounted.value);
    });
    function next() {
      current.value = (current.value + 1) % slides.value.length;
    }
    function startAutoplay() {
      stopAutoplay();
      if (slides.value.length < 2) return;
      timer = setInterval(() => {
        if (!paused.value) next();
      }, props.banner.interval);
    }
    function stopAutoplay() {
      if (timer) clearInterval(timer);
      timer = null;
    }
    const sectionEl = ref();
    const parallaxY = ref(0);
    watch(() => props.banner.interval, startAutoplay);
    useHead({
      link: computed(() => {
        const first = isSingle.value ? fixedImage.value : slides.value[0]?.imageUrl;
        return first ? [{ rel: "preload", as: "image", href: first, fetchpriority: "high", key: "banner-preload" }] : [];
      })
    });
    function parseBannerPosition(raw) {
      if (!raw) return { v: "middle", h: "center" };
      if (raw === "start" || raw === "center" || raw === "end") {
        return { v: "middle", h: raw };
      }
      const [vp, hp] = raw.split("-");
      return {
        v: vp === "top" || vp === "bottom" ? vp : "middle",
        h: hp === "start" || hp === "end" ? hp : "center"
      };
    }
    const position = computed(() => parseBannerPosition(activeSlide.value?.textPosition));
    const vAlignClass = computed(
      () => ({ top: "items-start", middle: "items-center", bottom: "items-end" })[position.value.v]
    );
    const hAlignClass = computed(
      () => ({ start: "justify-start text-start", center: "justify-center text-center", end: "justify-end text-end" })[position.value.h]
    );
    const blockClass = computed(
      () => position.value.h === "center" ? "flex flex-col items-center" : ""
    );
    const scrimStyle = computed(() => {
      const opacity = (props.banner.overlayOpacity ?? 45) / 100;
      const { h } = position.value;
      if (h === "center") {
        return { background: `radial-gradient(ellipse at center, rgba(6,16,32,${opacity + 0.15}) 0%, rgba(6,16,32,${opacity * 0.5}) 100%)` };
      }
      const direction = h === "end" ? "to left" : "to right";
      return {
        background: `linear-gradient(var(--scrim-dir, ${direction}), rgba(6,16,32,${Math.min(0.92, opacity + 0.25)}) 0%, rgba(6,16,32,${opacity * 0.4}) 55%, rgba(6,16,32,${opacity * 0.15}) 100%)`
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_Icon = __nuxt_component_0$1;
      _push(`<section${ssrRenderAttrs(mergeProps({
        ref_key: "sectionEl",
        ref: sectionEl,
        class: "relative w-full overflow-hidden bg-ink",
        "aria-roledescription": unref(t)("store.banner.carousel"),
        "aria-label": unref(t)("store.banner.label")
      }, _attrs))} data-v-0e2bc2f7><div class="relative h-[80vh] max-h-[880px] min-h-[540px] w-full" data-v-0e2bc2f7>`);
      if (unref(isSingle)) {
        _push(`<!--[-->`);
        if (unref(fixedImage)) {
          _push(`<img${ssrRenderAttr("src", unref(fixedImage))} alt="" class="banner-img absolute inset-x-0 top-[-6%] h-[112%] w-full object-cover will-change-transform" style="${ssrRenderStyle(unref(reducedMotion) || unref(parallaxY) === 0 ? {} : { transform: `translateY(${unref(parallaxY)}px)` })}" fetchpriority="high" data-v-0e2bc2f7>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!--[-->`);
        ssrRenderList(unref(slides), (slide, i) => {
          _push(`<!--[-->`);
          if (slide.imageUrl && (i === 0 || unref(mounted).has(i))) {
            _push(`<img${ssrRenderAttr("src", slide.imageUrl)} alt="" class="${ssrRenderClass([i === unref(current) ? "opacity-100" : "opacity-0", "banner-img absolute inset-x-0 top-[-6%] h-[112%] w-full object-cover transition-opacity duration-1000 will-change-transform"])}" style="${ssrRenderStyle(unref(reducedMotion) || unref(parallaxY) === 0 ? {} : { transform: `translateY(${unref(parallaxY)}px)` })}"${ssrRenderAttr("fetchpriority", i === 0 ? "high" : void 0)} data-v-0e2bc2f7>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]-->`);
      }
      _push(`<div class="${ssrRenderClass([`banner-scrim-${unref(position).h}`, "absolute inset-0"])}" style="${ssrRenderStyle(unref(scrimStyle))}" aria-hidden="true" data-v-0e2bc2f7></div><div class="absolute inset-0" data-v-0e2bc2f7><div class="${ssrRenderClass([[unref(vAlignClass), unref(hAlignClass)], "mx-auto flex h-full w-full max-w-7xl px-6 py-14 sm:px-10"])}" data-v-0e2bc2f7><div class="${ssrRenderClass([unref(blockClass), "max-w-xl"])}" data-v-0e2bc2f7>`);
      if (unref(activeSlide)?.headline) {
        _push(`<h1 class="banner-line font-display text-4xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl" style="${ssrRenderStyle({ "--d": "0ms" })}" data-v-0e2bc2f7>${ssrInterpolate(unref(activeSlide).headline)}</h1>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(activeSlide)?.subheadline) {
        _push(`<p class="banner-line mt-4 max-w-md text-base leading-relaxed text-white/85 sm:text-lg" style="${ssrRenderStyle({ "--d": "130ms" })}" data-v-0e2bc2f7>${ssrInterpolate(unref(activeSlide).subheadline)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="${ssrRenderClass([unref(position).h === "center" ? "justify-center" : "", "banner-line mt-8 flex flex-wrap gap-3"])}" style="${ssrRenderStyle({ "--d": "260ms" })}" data-v-0e2bc2f7>`);
      if (unref(activeSlide)?.cta1Label) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(activeSlide).cta1Url || "/shop",
          class: "flex h-12 items-center gap-2 rounded-full bg-gold-400 px-7 text-sm font-bold text-ink transition-all hover:bg-gold-300 active:scale-[0.98]"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(activeSlide).cta1Label)} `);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-right",
                class: "h-4 w-4 rtl:rotate-180"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createTextVNode(toDisplayString(unref(activeSlide).cta1Label) + " ", 1),
                createVNode(_component_Icon, {
                  name: "lucide:arrow-right",
                  class: "h-4 w-4 rtl:rotate-180"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(activeSlide)?.cta2Label && unref(activeSlide).cta2Url && unref(activeSlide).cta2External) {
        _push(`<a${ssrRenderAttr("href", unref(activeSlide).cta2Url)} target="_blank" rel="noopener" class="flex h-12 items-center gap-2 rounded-full border-2 border-white/70 px-7 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10" data-v-0e2bc2f7>${ssrInterpolate(unref(activeSlide).cta2Label)} `);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:external-link",
          class: "h-3.5 w-3.5"
        }, null, _parent));
        _push(`</a>`);
      } else if (unref(activeSlide)?.cta2Label && unref(activeSlide).cta2Url) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(activeSlide).cta2Url,
          class: "flex h-12 items-center rounded-full border-2 border-white/70 px-7 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(activeSlide).cta2Label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(activeSlide).cta2Label), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div></div>`);
      if (unref(slides).length > 1) {
        _push(`<!--[--><button type="button" class="absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30 md:flex ltr:left-4 rtl:right-4"${ssrRenderAttr("aria-label", unref(t)("store.banner.prev"))} data-v-0e2bc2f7>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-left",
          class: "h-5 w-5 rtl:rotate-180"
        }, null, _parent));
        _push(`</button><button type="button" class="absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30 md:flex ltr:right-4 rtl:left-4"${ssrRenderAttr("aria-label", unref(t)("store.banner.next"))} data-v-0e2bc2f7>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-right",
          class: "h-5 w-5 rtl:rotate-180"
        }, null, _parent));
        _push(`</button><div class="absolute bottom-5 flex w-full justify-center gap-2" data-v-0e2bc2f7><!--[-->`);
        ssrRenderList(unref(slides), (slide, i) => {
          _push(`<button type="button" class="${ssrRenderClass([i === unref(current) ? "w-7 bg-gold-400" : "w-2 bg-white/50 hover:bg-white/80", "h-2 rounded-full transition-all"])}"${ssrRenderAttr("aria-label", unref(t)("store.banner.goTo", { n: i + 1 }))}${ssrRenderAttr("aria-current", i === unref(current))} data-v-0e2bc2f7></button>`);
        });
        _push(`<!--]--></div><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/HeroBanner.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-0e2bc2f7"]]), { __name: "StoreHeroBanner" });

export { __nuxt_component_2 as _ };
//# sourceMappingURL=HeroBanner-4cCXDg4f.mjs.map

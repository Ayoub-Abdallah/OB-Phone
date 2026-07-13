<script setup lang="ts">
/**
 * Full-bleed hero banner.
 * - "slideshow": each slide is an image + its own text set, crossfading.
 * - "single": the first slide's image stays fixed while text sets rotate.
 * Text position uses flex logical alignment (start/center/end), so it
 * mirrors automatically in RTL. Autoplay pauses on hover/focus; swipe on
 * touch. Only transform/opacity are animated.
 */
export interface BannerSlideView {
  id: string;
  imageUrl: string | null;
  headline: string | null;
  subheadline: string | null;
  textPosition: 'start' | 'center' | 'end' | string | null;
  cta1Label: string | null;
  cta1Url: string | null;
  cta2Label: string | null;
  cta2Url: string | null;
  cta2External: boolean;
}
export interface BannerView {
  enabled: boolean;
  mode: 'single' | 'slideshow' | string;
  interval: number;
  overlayOpacity: number;
  slides: BannerSlideView[];
}

const props = defineProps<{ banner: BannerView }>();
const { t } = useI18n();

const current = ref(0);
const paused = ref(false);
const slides = computed(() => props.banner.slides);
const isSingle = computed(() => props.banner.mode === 'single');
const fixedImage = computed(() => slides.value.find((s) => s.imageUrl)?.imageUrl || null);
const activeSlide = computed(() => slides.value[current.value] || slides.value[0]);

const reducedMotion = ref(false);
let timer: ReturnType<typeof setInterval> | null = null;

// Only slides that have been shown get an <img> mounted. The slides are
// stacked in the viewport, so loading="lazy" would not defer them and the
// first paint would compete with every slide's image at once.
const mounted = ref(new Set<number>([0]));
watch(current, (i) => {
  mounted.value.add(i);
  mounted.value = new Set(mounted.value);
});

/** Warm the next slide's image off-thread so the crossfade never flashes. */
function preloadNext() {
  if (slides.value.length < 2 || !import.meta.client) return;
  const upcoming = slides.value[(current.value + 1) % slides.value.length];
  if (upcoming?.imageUrl) {
    const img = new Image();
    img.src = upcoming.imageUrl;
  }
}

function next() {
  current.value = (current.value + 1) % slides.value.length;
}
function prev() {
  current.value = (current.value - 1 + slides.value.length) % slides.value.length;
}
function go(i: number) {
  current.value = i;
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

// Swipe on mobile
let touchStartX = 0;
function onTouchStart(e: TouchEvent) {
  touchStartX = e.touches[0]?.clientX ?? 0;
}
function onTouchEnd(e: TouchEvent) {
  const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
  if (Math.abs(delta) < 40) return;
  const rtl = document.documentElement.dir === 'rtl';
  // Swiping toward the "next" side follows reading direction
  if ((delta < 0) !== rtl) next();
  else prev();
}

// Subtle parallax on the image layer (transform only, rAF-throttled)
const sectionEl = ref<HTMLElement>();
const parallaxY = ref(0);
let rafPending = false;
function onScroll() {
  if (rafPending || reducedMotion.value) return;
  rafPending = true;
  requestAnimationFrame(() => {
    rafPending = false;
    const rect = sectionEl.value?.getBoundingClientRect();
    if (!rect) return;
    // Only while the banner is on screen
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      parallaxY.value = Math.max(-38, Math.min(38, Math.round(-rect.top * 0.12)));
    }
  });
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  startAutoplay();
  if (!reducedMotion.value) {
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  // Warm the upcoming slide shortly before the switch, never during the
  // initial load where it would compete with the LCP image
  const warmDelay = Math.max(2500, props.banner.interval - 1500);
  setTimeout(preloadNext, warmDelay);
  watch(current, () => setTimeout(preloadNext, 300));
});
onBeforeUnmount(() => {
  stopAutoplay();
  window.removeEventListener('scroll', onScroll);
});
watch(() => props.banner.interval, startAutoplay);

// The first slide is the LCP element: tell the browser at parse time
useHead({
  link: computed(() => {
    const first = isSingle.value ? fixedImage.value : slides.value[0]?.imageUrl;
    return first
      ? [{ rel: 'preload', as: 'image', href: first, fetchpriority: 'high', key: 'banner-preload' }]
      : [];
  }),
});

/**
 * Text position is a 3×3 grid: "<top|middle|bottom>-<start|center|end>".
 * Legacy single values (start/center/end) map to the middle row.
 * Horizontal start/end are logical, so RTL mirrors automatically.
 */
function parseBannerPosition(raw: string | null | undefined): {
  v: 'top' | 'middle' | 'bottom';
  h: 'start' | 'center' | 'end';
} {
  if (!raw) return { v: 'middle', h: 'center' };
  if (raw === 'start' || raw === 'center' || raw === 'end') {
    return { v: 'middle', h: raw };
  }
  const [vp, hp] = raw.split('-');
  return {
    v: vp === 'top' || vp === 'bottom' ? vp : 'middle',
    h: hp === 'start' || hp === 'end' ? hp : 'center',
  };
}

const position = computed(() => parseBannerPosition(activeSlide.value?.textPosition));

// Outer row flex: cross axis (items) = vertical, main axis (justify) = horizontal
const vAlignClass = computed(
  () =>
    ({ top: 'items-start', middle: 'items-center', bottom: 'items-end' })[position.value.v]
);
const hAlignClass = computed(
  () =>
    ({ start: 'justify-start text-start', center: 'justify-center text-center', end: 'justify-end text-end' })[position.value.h]
);
// Centered text: the block itself centers its children (h1/p/CTAs have
// different widths; without this the narrower ones sit visibly off-center)
const blockClass = computed(() =>
  position.value.h === 'center' ? 'flex flex-col items-center' : ''
);

const scrimStyle = computed(() => {
  const opacity = (props.banner.overlayOpacity ?? 45) / 100;
  const { h } = position.value;
  if (h === 'center') {
    return { background: `radial-gradient(ellipse at center, rgba(6,16,32,${opacity + 0.15}) 0%, rgba(6,16,32,${opacity * 0.5}) 100%)` };
  }
  const direction = h === 'end' ? 'to left' : 'to right';
  return {
    background: `linear-gradient(var(--scrim-dir, ${direction}), rgba(6,16,32,${Math.min(0.92, opacity + 0.25)}) 0%, rgba(6,16,32,${opacity * 0.4}) 55%, rgba(6,16,32,${opacity * 0.15}) 100%)`,
  };
});
</script>

<template>
  <section
    ref="sectionEl"
    class="relative w-full overflow-hidden bg-ink"
    :aria-roledescription="t('store.banner.carousel')"
    :aria-label="t('store.banner.label')"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <div class="relative h-[80vh] max-h-[880px] min-h-[540px] w-full">
      <!-- Image layer -->
      <template v-if="isSingle">
        <img
          v-if="fixedImage"
          :src="fixedImage"
          alt=""
          class="banner-img absolute inset-x-0 top-[-6%] h-[112%] w-full object-cover will-change-transform"
          :style="reducedMotion || parallaxY === 0 ? {} : { transform: `translateY(${parallaxY}px)` }"
          fetchpriority="high"
        >
      </template>
      <template v-else>
        <template v-for="(slide, i) in slides" :key="slide.id">
          <img
            v-if="slide.imageUrl && (i === 0 || mounted.has(i))"
            :src="slide.imageUrl"
            alt=""
            class="banner-img absolute inset-x-0 top-[-6%] h-[112%] w-full object-cover transition-opacity duration-1000 will-change-transform"
            :class="i === current ? 'opacity-100' : 'opacity-0'"
            :style="reducedMotion || parallaxY === 0 ? {} : { transform: `translateY(${parallaxY}px)` }"
            :fetchpriority="i === 0 ? 'high' : undefined"
          >
        </template>
      </template>

      <!-- Legibility scrim (direction mirrors in RTL via --scrim-dir) -->
      <div
        class="absolute inset-0"
        :class="`banner-scrim-${position.h}`"
        :style="scrimStyle"
        aria-hidden="true"
      />

      <!-- Text sets: 3×3 position grid via flex alignment -->
      <div class="absolute inset-0">
        <div
          class="mx-auto flex h-full w-full max-w-7xl px-6 py-14 sm:px-10"
          :class="[vAlignClass, hAlignClass]"
        >
          <Transition name="banner-text" mode="out-in">
            <div :key="activeSlide?.id" class="max-w-xl" :class="blockClass">
              <h1
                v-if="activeSlide?.headline"
                class="banner-line font-display text-4xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl"
                style="--d: 0ms"
              >
                {{ activeSlide.headline }}
              </h1>
              <p
                v-if="activeSlide?.subheadline"
                class="banner-line mt-4 max-w-md text-base leading-relaxed text-white/85 sm:text-lg"
                style="--d: 130ms"
              >
                {{ activeSlide.subheadline }}
              </p>
              <div
                class="banner-line mt-8 flex flex-wrap gap-3"
                :class="position.h === 'center' ? 'justify-center' : ''"
                style="--d: 260ms"
              >
                <NuxtLink
                  v-if="activeSlide?.cta1Label"
                  :to="activeSlide.cta1Url || '/shop'"
                  class="flex h-12 items-center gap-2 rounded-full bg-gold-400 px-7 text-sm font-bold text-ink transition-all hover:bg-gold-300 active:scale-[0.98]"
                >
                  {{ activeSlide.cta1Label }}
                  <Icon name="lucide:arrow-right" class="h-4 w-4 rtl:rotate-180" />
                </NuxtLink>
                <a
                  v-if="activeSlide?.cta2Label && activeSlide.cta2Url && activeSlide.cta2External"
                  :href="activeSlide.cta2Url"
                  target="_blank"
                  rel="noopener"
                  class="flex h-12 items-center gap-2 rounded-full border-2 border-white/70 px-7 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  {{ activeSlide.cta2Label }}
                  <Icon name="lucide:external-link" class="h-3.5 w-3.5" />
                </a>
                <NuxtLink
                  v-else-if="activeSlide?.cta2Label && activeSlide.cta2Url"
                  :to="activeSlide.cta2Url"
                  class="flex h-12 items-center rounded-full border-2 border-white/70 px-7 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  {{ activeSlide.cta2Label }}
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Controls -->
      <template v-if="slides.length > 1">
        <button
          type="button"
          class="absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30 md:flex ltr:left-4 rtl:right-4"
          :aria-label="t('store.banner.prev')"
          @click="prev"
        >
          <Icon name="lucide:chevron-left" class="h-5 w-5 rtl:rotate-180" />
        </button>
        <button
          type="button"
          class="absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30 md:flex ltr:right-4 rtl:left-4"
          :aria-label="t('store.banner.next')"
          @click="next"
        >
          <Icon name="lucide:chevron-right" class="h-5 w-5 rtl:rotate-180" />
        </button>
        <div class="absolute bottom-5 flex w-full justify-center gap-2">
          <button
            v-for="(slide, i) in slides"
            :key="slide.id"
            type="button"
            class="h-2 rounded-full transition-all"
            :class="i === current ? 'w-7 bg-gold-400' : 'w-2 bg-white/50 hover:bg-white/80'"
            :aria-label="t('store.banner.goTo', { n: i + 1 })"
            :aria-current="i === current"
            @click="go(i)"
          />
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .banner-line {
    animation: banner-rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
    animation-delay: var(--d, 0ms);
  }
  .banner-text-enter-active,
  .banner-text-leave-active {
    transition: opacity 0.45s ease, transform 0.45s ease;
  }
  .banner-text-enter-from {
    opacity: 0;
    transform: translateY(14px);
  }
  .banner-text-leave-to {
    opacity: 0;
    transform: translateY(-10px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .banner-img {
    transform: none !important;
    transition: none !important;
  }
}

@keyframes banner-rise {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

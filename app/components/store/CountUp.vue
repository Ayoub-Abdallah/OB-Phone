<script setup lang="ts">
/** Animated counter: counts up from 0 when scrolled into view (rAF, ease-out). */
const props = withDefaults(
  defineProps<{ value: number; duration?: number; suffix?: string }>(),
  { duration: 1400, suffix: '' }
);

const display = ref(0);
const el = ref<HTMLElement>();
let started = false;

function animate() {
  if (started) return;
  started = true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    display.value = props.value;
    return;
  }
  const start = performance.now();
  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / props.duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    display.value = Math.round(props.value * eased);
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

onMounted(() => {
  if (!el.value || !('IntersectionObserver' in window)) {
    display.value = props.value;
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        animate();
        observer.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  observer.observe(el.value);
  onBeforeUnmount(() => observer.disconnect());
});

watch(
  () => props.value,
  (v) => {
    if (started) display.value = v;
  }
);
</script>

<template>
  <span ref="el">{{ display.toLocaleString() }}{{ suffix }}</span>
</template>

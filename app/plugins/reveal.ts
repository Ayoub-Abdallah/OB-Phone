/**
 * v-reveal: scroll-triggered entrance via a shared IntersectionObserver.
 * Elements start translated/transparent (CSS class, transform/opacity only)
 * and settle when they enter the viewport. Usage:
 *   v-reveal            — rise on scroll
 *   v-reveal="120"      — with 120ms extra delay (stagger)
 * No-op on the server and under prefers-reduced-motion.
 */
export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.server) {
    // SSR: directive must exist so rendering succeeds; emits untouched HTML
    nuxtApp.vueApp.directive('reveal', {
      getSSRProps() {
        return {};
      },
    });
    return;
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let observer: IntersectionObserver | null = null;
  if (!reduced && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in');
            observer!.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
  }

  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding) {
      if (!observer) return; // reduced motion or unsupported: show immediately
      el.classList.add('reveal-init');
      const delay = Number(binding.value) || 0;
      if (delay) el.style.transitionDelay = `${delay}ms`;
      observer.observe(el);
    },
    unmounted(el: HTMLElement) {
      observer?.unobserve(el);
    },
  });
});

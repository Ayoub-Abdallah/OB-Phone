/**
 * Chart.js is only used by admin pages (dashboard, finance). Loading it
 * eagerly would put ~70 KB of parse work into every storefront visit, so
 * registration happens on the first navigation into /admin.
 */
let registered = false;

async function registerChartJs() {
  if (registered) return;
  registered = true;

  const {
    Chart: ChartJS,
    Title,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Filler,
  } = await import('chart.js');

  ChartJS.register(
    Title,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Filler
  );

  ChartJS.defaults.font.family = 'Inter, system-ui, sans-serif';
  ChartJS.defaults.color = '#6B7280';
  ChartJS.defaults.plugins.legend.display = false;
  ChartJS.defaults.plugins.tooltip.backgroundColor = '#1F2937';
  ChartJS.defaults.plugins.tooltip.padding = 10;
  ChartJS.defaults.plugins.tooltip.cornerRadius = 6;
  ChartJS.defaults.plugins.tooltip.titleFont = { weight: '600' };
}

export default defineNuxtPlugin(() => {
  const route = useRoute();
  if (route.path.startsWith('/admin')) {
    // Entering directly on an admin page: register before charts render
    return registerChartJs();
  }
  // Otherwise register lazily on the first client-side hop into /admin
  const router = useRouter();
  const stop = router.beforeEach(async (to) => {
    if (to.path.startsWith('/admin')) {
      await registerChartJs();
      stop();
    }
  });
});

import { a as useI18n, e as useFetch } from './server.mjs';

function useShopConfig() {
  const { data: config, ...rest } = useFetch("/api/shop/config", {
    key: "shop-config",
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key]
  }, "$-fUSQ7u80p");
  return { config, ...rest };
}
function useShopPrice() {
  const { config } = useShopConfig();
  const { locale } = useI18n();
  const formatPrice = (value) => {
    if (value === null || value === void 0) return "";
    const currency = config.value?.currency || "DZD";
    const localeTag = locale.value === "ar" ? "ar-DZ" : locale.value === "en" ? "en-US" : "fr-FR";
    if (currency === "DZD") {
      const num = new Intl.NumberFormat(localeTag, {
        maximumFractionDigits: value % 1 === 0 ? 0 : 2
      }).format(value);
      return locale.value === "ar" ? `${num} دج` : `${num} DA`;
    }
    return new Intl.NumberFormat(localeTag, {
      style: "currency",
      currency,
      maximumFractionDigits: value % 1 === 0 ? 0 : 2
    }).format(value);
  };
  return { config, formatPrice };
}
const TILE_CLASSES = [
  "bg-tile-blue",
  "bg-tile-sand",
  "bg-tile-sky",
  "bg-tile-cream",
  "bg-tile-mist",
  "bg-tile-cloud"
];
function tileClassFor(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = hash * 31 + id.charCodeAt(i) | 0;
  }
  return TILE_CLASSES[Math.abs(hash) % TILE_CLASSES.length];
}

export { useShopConfig as a, tileClassFor as t, useShopPrice as u };
//# sourceMappingURL=useShop-CuvKZEiL.mjs.map

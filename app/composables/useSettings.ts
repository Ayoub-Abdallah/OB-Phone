// API response shape (flat)
interface ApiSettings {
  id: number;
  businessName: string | null;
  currency: string | null;
  defaultMargin: number | null;
  lowStockAlert: boolean | number | null;
  outOfStockAlert: boolean | number | null;
  emailDailyReport: boolean | number | null;
  language: string | null;
  theme: string | null;
  invoiceTemplate: string | null;
  siteUrl: string | null;
  phoneCountryCode: string | null;
  storePhone: string | null;
  storeAddress: string | null;
  updatedAt: string | null;
}

// Frontend shape (nested for UI)
export interface Settings {
  businessName: string;
  currency: 'DZD' | 'EUR' | 'USD' | 'GBP';
  defaultMargin: number;
  language: 'fr' | 'en' | 'ar';
  theme: 'default' | 'dark-grey' | 'professional-blue' | 'elegant-purple' | 'soft-green';
  invoiceTemplate: string | null;
  siteUrl: string;
  phoneCountryCode: string;
  storePhone: string;
  storeAddress: string;
  logoUrl: string;
  faviconUrl: string;
  ogImageUrl: string;
  showSiteName: boolean;
  siteTitle: string;
  siteDescription: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  mapLat: number | null;
  mapLng: number | null;
  stockAlerts: {
    lowStock: boolean;
    outOfStock: boolean;
    emailDaily: boolean;
  };
}

// Transform API response to frontend shape
function transformFromApi(api: ApiSettings): Settings {
  return {
    businessName: api.businessName ?? 'Atlas Inventory',
    currency: (api.currency as Settings['currency']) ?? 'DZD',
    defaultMargin: api.defaultMargin ?? 30,
    language: (api.language as Settings['language']) ?? 'fr',
    theme: (api.theme as Settings['theme']) ?? 'default',
    invoiceTemplate: api.invoiceTemplate ?? null,
    siteUrl: api.siteUrl ?? '',
    phoneCountryCode: api.phoneCountryCode ?? '+213',
    storePhone: api.storePhone ?? '',
    storeAddress: api.storeAddress ?? '',
    logoUrl: (api as any).logoUrl ?? '',
    faviconUrl: (api as any).faviconUrl ?? '',
    ogImageUrl: (api as any).ogImageUrl ?? '',
    showSiteName: (api as any).showSiteName !== false && (api as any).showSiteName !== 0,
    siteTitle: (api as any).siteTitle ?? '',
    siteDescription: (api as any).siteDescription ?? '',
    facebookUrl: (api as any).facebookUrl ?? '',
    instagramUrl: (api as any).instagramUrl ?? '',
    tiktokUrl: (api as any).tiktokUrl ?? '',
    mapLat: (api as any).mapLat ?? null,
    mapLng: (api as any).mapLng ?? null,
    stockAlerts: {
      lowStock: Boolean(api.lowStockAlert),
      outOfStock: Boolean(api.outOfStockAlert),
      emailDaily: Boolean(api.emailDailyReport),
    },
  };
}

// Transform frontend shape to API payload
function transformToApi(settings: Settings): Partial<ApiSettings> {
  return {
    businessName: settings.businessName,
    currency: settings.currency,
    defaultMargin: settings.defaultMargin,
    language: settings.language,
    theme: settings.theme,
    invoiceTemplate: settings.invoiceTemplate,
    siteUrl: settings.siteUrl || null,
    phoneCountryCode: settings.phoneCountryCode || '+213',
    storePhone: settings.storePhone || null,
    storeAddress: settings.storeAddress || null,
    showSiteName: settings.showSiteName,
    siteTitle: settings.siteTitle || null,
    siteDescription: settings.siteDescription || null,
    facebookUrl: settings.facebookUrl || null,
    instagramUrl: settings.instagramUrl || null,
    tiktokUrl: settings.tiktokUrl || null,
    mapLat: settings.mapLat,
    mapLng: settings.mapLng,
    lowStockAlert: settings.stockAlerts.lowStock,
    outOfStockAlert: settings.stockAlerts.outOfStock,
    emailDailyReport: settings.stockAlerts.emailDaily,
  };
}

export const useSettings = () => {
  const { data: rawSettings, refresh } = useAsyncData<ApiSettings>(
    'settings',
    () => $fetch('/api/settings')
  );

  // Transform raw API data to frontend shape
  const settings = computed<Settings | null>(() => {
    if (!rawSettings.value) return null;
    return transformFromApi(rawSettings.value);
  });

  const currencySymbol = computed(() => {
    switch (settings.value?.currency) {
      case 'DZD':
        return 'DA';
      case 'EUR':
        return '€';
      case 'USD':
        return '$';
      case 'GBP':
        return '£';
      default:
        return 'DA';
    }
  });

  const currencyIcon = computed(() => {
    switch (settings.value?.currency) {
      case 'DZD':
        return 'lucide:banknote';
      case 'EUR':
        return 'lucide:euro';
      case 'USD':
        return 'lucide:dollar-sign';
      case 'GBP':
        return 'lucide:pound-sterling';
      default:
        return 'lucide:banknote';
    }
  });

  async function updateSettings(newSettings: Settings) {
    try {
      await $fetch('/api/settings', {
        method: 'POST',
        body: transformToApi(newSettings),
      });
      await refresh();
      return true;
    } catch (e) {
      console.error('Failed to save settings', e);
      return false;
    }
  }

  return {
    settings,
    currencySymbol,
    currencyIcon,
    updateSettings,
    refresh,
  };
};

<script setup lang="ts">
import { whatsappLink, formatPhone } from '~~/shared/utils/phone';

const { t } = useI18n();
const { config } = useShopConfig();

const waHref = computed(() =>
  whatsappLink(config.value?.storePhone, config.value?.phoneCountryCode || '+213')
);
const year = new Date().getFullYear();
</script>

<template>
  <footer class="border-t border-gray-100 bg-gray-50 font-store">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
      <div>
        <div class="mb-3 flex items-center gap-2.5">
          <img :src="config?.logoUrl || '/branding/logo-small.webp'" alt="" class="h-8 w-auto" >
          <span v-if="config?.showSiteName" class="font-display text-base font-bold tracking-tight text-ink">
            {{ config?.businessName }}
          </span>
        </div>
        <p class="max-w-xs text-sm leading-relaxed text-gray-600">
          {{ t('store.footer.tagline') }}
        </p>
        <div v-if="config?.facebookUrl || config?.instagramUrl || config?.tiktokUrl" class="mt-4 flex items-center gap-2">
          <a
            v-if="config?.facebookUrl"
            :href="config.facebookUrl"
            target="_blank"
            rel="noopener"
            aria-label="Facebook"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-cobalt-300 hover:text-cobalt-600"
          >
            <Icon name="lucide:facebook" class="h-4 w-4" />
          </a>
          <a
            v-if="config?.instagramUrl"
            :href="config.instagramUrl"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-cobalt-300 hover:text-cobalt-600"
          >
            <Icon name="lucide:instagram" class="h-4 w-4" />
          </a>
          <a
            v-if="config?.tiktokUrl"
            :href="config.tiktokUrl"
            target="_blank"
            rel="noopener"
            aria-label="TikTok"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-cobalt-300 hover:text-cobalt-600"
          >
            <Icon name="lucide:music-2" class="h-4 w-4" />
          </a>
        </div>
      </div>

      <nav :aria-label="t('store.footer.links')">
        <h2 class="mb-3 font-display text-sm font-semibold text-ink">
          {{ t('store.footer.links') }}
        </h2>
        <ul class="space-y-2 text-sm text-gray-600">
          <li>
            <NuxtLink to="/shop" class="hover:text-cobalt-600">{{ t('store.nav.shop') }}</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/cart" class="hover:text-cobalt-600">{{ t('store.nav.cart') }}</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/#repairs" class="hover:text-cobalt-600">{{ t('store.footer.repairs') }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="mb-3 font-display text-sm font-semibold text-ink">
          {{ t('store.footer.contact') }}
        </h2>
        <ul class="space-y-2 text-sm text-gray-600">
          <li v-if="config?.storePhone" class="flex items-center gap-2">
            <Icon name="lucide:phone" class="h-4 w-4 shrink-0 text-gray-400" />
            <a :href="`tel:${config.storePhone}`" class="hover:text-cobalt-600" dir="ltr">
              {{ formatPhone(config.storePhone) || config.storePhone }}
            </a>
          </li>
          <li v-if="waHref" class="flex items-center gap-2">
            <Icon name="lucide:message-circle" class="h-4 w-4 shrink-0 text-gray-400" />
            <a :href="waHref" target="_blank" rel="noopener" class="hover:text-cobalt-600">
              WhatsApp
            </a>
          </li>
          <li v-if="config?.storeAddress" class="flex items-start gap-2">
            <Icon name="lucide:map-pin" class="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
            <NuxtLink to="/#location" class="hover:text-cobalt-600">{{ config.storeAddress }}</NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-gray-100 py-4">
      <p class="mx-auto max-w-7xl px-4 text-xs text-gray-500 sm:px-6">
        © {{ year }} {{ config?.businessName || 'Atlas' }}. {{ t('store.footer.rights') }}
      </p>
    </div>
  </footer>
</template>

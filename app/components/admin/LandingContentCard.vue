<script setup lang="ts">
/**
 * Landing sections manager: partner logos, testimonials and the deals
 * promo band. Stored as JSON in settings; partner logos upload through
 * the media pipeline.
 */
const { t } = useI18n();
const toast = useToast();

const { data: raw, refresh } = await useFetch<any>('/api/settings', {
  key: 'settings-landing-content',
});

interface Partner { name: string; imageUrl: string }
interface Testimonial { name: string; text: string; rating: number }

const partners = ref<Partner[]>([]);
const testimonials = ref<Testimonial[]>([]);
const deals = reactive({ enabled: false, title: '', text: '', url: '/shop' });

watch(
  raw,
  (s) => {
    if (!s) return;
    partners.value = Array.isArray(s.partners) ? [...s.partners] : [];
    testimonials.value = Array.isArray(s.testimonials) ? [...s.testimonials] : [];
    deals.enabled = !!s.dealsEnabled;
    deals.title = s.dealsTitle || '';
    deals.text = s.dealsText || '';
    deals.url = s.dealsUrl || '/shop';
  },
  { immediate: true }
);

const saving = ref(false);
const uploadingPartner = ref(false);
const partnerInput = ref<HTMLInputElement>();
const partnerName = ref('');

async function addPartnerLogo(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  uploadingPartner.value = true;
  try {
    const optimized = await downscaleImage(file, 400);
    const form = new FormData();
    form.append('file', optimized);
    const res = await $fetch<{ url: string }>('/api/settings/site-asset', {
      method: 'POST',
      body: form,
    });
    partners.value.push({ name: partnerName.value.trim(), imageUrl: res.url });
    await $fetch('/api/settings', {
      method: 'POST',
      body: { partners: partners.value },
    });
    partnerName.value = '';
    await refresh();
    toast.success(t('settings.content.partnerAdded'));
  } catch (err: any) {
    toast.error(err?.data?.message || t('settings.content.saveFailed'));
  } finally {
    uploadingPartner.value = false;
    if (partnerInput.value) partnerInput.value.value = '';
  }
}

function removePartner(index: number) {
  partners.value.splice(index, 1);
}

function addTestimonial() {
  testimonials.value.push({ name: '', text: '', rating: 5 });
}
function removeTestimonial(index: number) {
  testimonials.value.splice(index, 1);
}

async function save() {
  saving.value = true;
  try {
    await $fetch('/api/settings', {
      method: 'POST',
      body: {
        partners: partners.value.filter((p) => p.imageUrl),
        testimonials: testimonials.value.filter((tm) => tm.name.trim() && tm.text.trim()),
        dealsEnabled: deals.enabled,
        dealsTitle: deals.title || null,
        dealsText: deals.text || null,
        dealsUrl: deals.url || '/shop',
      },
    });
    await refresh();
    toast.success(t('settings.content.saved'));
  } catch (e: any) {
    toast.error(e?.data?.message || t('settings.content.saveFailed'));
  } finally {
    saving.value = false;
  }
}

const inputClass =
  'h-9 w-full rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100';
// Fixed-width fields: no w-full (it would win the cascade and blow up rows)
const narrowClass =
  'h-9 rounded-md border border-gray-200 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100';
</script>

<template>
  <div class="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
    <h2 class="mb-4 text-base font-semibold text-gray-900">{{ t('settings.content.title') }}</h2>

    <div class="space-y-6">
      <!-- Partners -->
      <section>
        <h3 class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
          {{ t('settings.content.partners') }}
        </h3>
        <div v-if="partners.length" class="mb-3 flex flex-wrap gap-3">
          <div
            v-for="(partner, i) in partners"
            :key="i"
            class="group relative flex h-14 w-28 items-center justify-center rounded-lg border border-gray-100 bg-gray-50 p-2"
          >
            <img :src="partner.imageUrl" :alt="partner.name" class="max-h-full max-w-full object-contain">
            <button
              type="button"
              class="absolute -right-1.5 -top-1.5 hidden h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white group-hover:flex"
              :aria-label="`${t('app.delete')} ${partner.name}`"
              @click="removePartner(i)"
            >
              <Icon name="lucide:x" class="h-3 w-3" />
            </button>
          </div>
        </div>
        <div class="flex gap-2">
          <input
            v-model="partnerName"
            type="text"
            :class="inputClass"
            :placeholder="t('settings.content.partnerName')"
          >
          <UiButton variant="outline" size="sm" class="h-9 shrink-0" :loading="uploadingPartner" @click="partnerInput?.click()">
            <Icon name="lucide:upload" class="h-3.5 w-3.5 ltr:mr-1.5 rtl:ml-1.5" />
            {{ t('settings.content.partnerUpload') }}
          </UiButton>
          <input ref="partnerInput" type="file" accept="image/*" class="hidden" @change="addPartnerLogo">
        </div>
      </section>

      <!-- Testimonials -->
      <section>
        <div class="mb-2 flex items-center justify-between">
          <h3 class="text-xs font-semibold uppercase tracking-wide text-gray-500">
            {{ t('settings.content.testimonials') }}
          </h3>
          <UiButton variant="ghost" size="sm" @click="addTestimonial">
            <Icon name="lucide:plus" class="h-3.5 w-3.5 ltr:mr-1 rtl:ml-1" />
            {{ t('settings.content.addTestimonial') }}
          </UiButton>
        </div>
        <div v-for="(tm, i) in testimonials" :key="i" class="mb-2 flex flex-wrap items-start gap-2 sm:flex-nowrap">
          <input v-model="tm.name" type="text" :class="[narrowClass, 'w-full shrink-0 sm:w-36']" :placeholder="t('settings.content.tmName')">
          <input v-model="tm.text" type="text" :class="[inputClass, 'min-w-0 flex-1 basis-48']" maxlength="280" :placeholder="t('settings.content.tmText')">
          <select v-model.number="tm.rating" :class="[narrowClass, 'w-16 shrink-0']" :aria-label="t('settings.content.tmRating')">
            <option v-for="r in [5, 4, 3, 2, 1]" :key="r" :value="r">{{ r }}★</option>
          </select>
          <button
            type="button"
            class="mt-1.5 rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
            :aria-label="t('app.delete')"
            @click="removeTestimonial(i)"
          >
            <Icon name="lucide:x" class="h-4 w-4" />
          </button>
        </div>
        <p v-if="!testimonials.length" class="text-xs text-gray-400">{{ t('settings.content.noTestimonials') }}</p>
      </section>

      <!-- Deals -->
      <section>
        <label class="mb-2 flex items-center gap-2.5">
          <input v-model="deals.enabled" type="checkbox" class="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500">
          <span class="text-xs font-semibold uppercase tracking-wide text-gray-500">
            {{ t('settings.content.deals') }}
          </span>
        </label>
        <div v-if="deals.enabled" class="grid gap-2 sm:grid-cols-2">
          <input v-model="deals.title" type="text" :class="inputClass" :placeholder="t('settings.content.dealsTitle')">
          <input v-model="deals.url" type="text" :class="inputClass" :placeholder="t('settings.content.dealsUrl')" dir="ltr">
          <input v-model="deals.text" type="text" :class="[inputClass, 'sm:col-span-2']" :placeholder="t('settings.content.dealsText')">
        </div>
      </section>

      <div class="flex justify-end border-t border-gray-100 pt-4">
        <UiButton :loading="saving" @click="save">{{ t('settings.content.save') }}</UiButton>
      </div>
    </div>
  </div>
</template>

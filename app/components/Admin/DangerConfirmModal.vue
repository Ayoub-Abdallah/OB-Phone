<script setup lang="ts">
/**
 * AdminDangerConfirmModal — Two-step destructive action confirmation.
 *
 * Step 1: Description + "I understand, proceed" CTA.
 * Step 2: Type the exact confirmation phrase to unlock the confirm button.
 *
 * Emits:
 *   confirm — user completed both steps and clicked the final button
 *   close   — user cancelled at any step
 */

const props = defineProps<{
  open: boolean;
  title: string;
  description: string;
  /** The exact phrase the admin must type, e.g. "reset sales" */
  phrase: string;
  loading?: boolean;
}>();

const emit = defineEmits<{
  (e: 'confirm'): void;
  (e: 'close'): void;
}>();

const step = ref<1 | 2>(1);
const inputValue = ref('');

const phraseMatches = computed(() => inputValue.value.trim() === props.phrase);

// Reset state whenever the modal opens/closes
watch(
  () => props.open,
  (val) => {
    if (!val) {
      step.value = 1;
      inputValue.value = '';
    }
  }
);

function proceedToStep2() {
  step.value = 2;
}

function handleConfirm() {
  if (!phraseMatches.value) return;
  emit('confirm');
}

function handleClose() {
  emit('close');
}
</script>

<template>
  <Teleport to="body">
    <Transition name="danger-modal">
      <div
        v-if="open"
        class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        role="dialog"
        :aria-modal="true"
        :aria-labelledby="`danger-modal-title-${phrase.replace(/\s/g, '-')}`"
      >
        <!-- Backdrop -->
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="handleClose"
        />

        <!-- Panel -->
        <div
          class="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
        >
          <!-- Red top bar -->
          <div class="h-1.5 w-full bg-gradient-to-r from-red-500 via-red-600 to-orange-500" />

          <!-- Step 1: Warning -->
          <template v-if="step === 1">
            <div class="p-6">
              <!-- Icon + Title -->
              <div class="flex items-start gap-4">
                <div
                  class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-red-100"
                >
                  <Icon name="lucide:triangle-alert" class="h-5 w-5 text-red-600" />
                </div>
                <div class="flex-1 min-w-0">
                  <h2
                    :id="`danger-modal-title-${phrase.replace(/\s/g, '-')}`"
                    class="text-base font-bold text-gray-900"
                  >
                    {{ title }}
                  </h2>
                  <p class="mt-2 text-sm text-gray-600 leading-relaxed">
                    {{ description }}
                  </p>
                </div>
              </div>

              <!-- Warning box -->
              <div
                class="mt-5 rounded-xl border border-red-200 bg-red-50 p-4"
              >
                <div class="flex items-center gap-2 mb-2">
                  <Icon name="lucide:shield-alert" class="h-4 w-4 text-red-500 flex-shrink-0" />
                  <span class="text-sm font-semibold text-red-700">This action cannot be undone</span>
                </div>
                <ul class="space-y-1 text-xs text-red-600 list-disc list-inside">
                  <li>All affected data will be permanently removed</li>
                  <li>This may affect your financial reports and inventory</li>
                  <li>Consider exporting a backup before proceeding</li>
                </ul>
              </div>

              <!-- Actions -->
              <div class="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  class="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
                  @click="handleClose"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  class="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
                  @click="proceedToStep2"
                >
                  I understand, proceed →
                </button>
              </div>
            </div>
          </template>

          <!-- Step 2: Type to confirm -->
          <template v-else>
            <div class="p-6">
              <!-- Icon + Title -->
              <div class="flex items-start gap-4">
                <div
                  class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-orange-100"
                >
                  <Icon name="lucide:keyboard" class="h-5 w-5 text-orange-600" />
                </div>
                <div class="flex-1 min-w-0">
                  <h2 class="text-base font-bold text-gray-900">
                    Confirm your action
                  </h2>
                  <p class="mt-1 text-sm text-gray-500">
                    Type the confirmation phrase exactly as shown below to proceed.
                  </p>
                </div>
              </div>

              <!-- Phrase display -->
              <div class="mt-5">
                <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Type this phrase:
                </p>
                <div
                  class="rounded-lg border border-dashed border-orange-300 bg-orange-50 px-4 py-2.5 text-center font-mono text-sm font-bold text-orange-700 select-all"
                >
                  {{ phrase }}
                </div>
              </div>

              <!-- Input -->
              <div class="mt-4">
                <input
                  v-model="inputValue"
                  type="text"
                  :placeholder="`Type: ${phrase}`"
                  autocomplete="off"
                  spellcheck="false"
                  class="block w-full rounded-lg border px-4 py-2.5 text-sm font-mono transition-colors focus:outline-none focus:ring-2"
                  :class="
                    inputValue
                      ? phraseMatches
                        ? 'border-green-400 bg-green-50 text-green-800 ring-green-300 focus:ring-green-400'
                        : 'border-red-300 bg-red-50 text-red-800 focus:ring-red-400'
                      : 'border-gray-300 bg-white text-gray-900 focus:ring-orange-400'
                  "
                  @keydown.enter="handleConfirm"
                />
                <p v-if="inputValue && !phraseMatches" class="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                  <Icon name="lucide:x-circle" class="h-3.5 w-3.5" />
                  Phrase doesn't match. Check for typos.
                </p>
                <p v-else-if="phraseMatches" class="mt-1.5 flex items-center gap-1 text-xs text-green-600">
                  <Icon name="lucide:check-circle-2" class="h-3.5 w-3.5" />
                  Phrase matches. You can now confirm.
                </p>
              </div>

              <!-- Actions -->
              <div class="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  class="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                  @click="step = 1"
                >
                  <Icon name="lucide:arrow-left" class="h-3.5 w-3.5" />
                  Back
                </button>
                <div class="flex items-center gap-3">
                  <button
                    type="button"
                    class="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    @click="handleClose"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    :disabled="!phraseMatches || loading"
                    class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-all focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                    :class="
                      phraseMatches && !loading
                        ? 'bg-red-600 hover:bg-red-700 shadow-sm'
                        : 'bg-red-400'
                    "
                    @click="handleConfirm"
                  >
                    <Icon
                      v-if="loading"
                      name="lucide:loader-2"
                      class="h-4 w-4 animate-spin"
                    />
                    <Icon v-else name="lucide:trash-2" class="h-4 w-4" />
                    {{ loading ? 'Processing…' : 'Confirm Reset' }}
                  </button>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.danger-modal-enter-active,
.danger-modal-leave-active {
  transition: opacity 0.2s ease;
}
.danger-modal-enter-active .relative,
.danger-modal-leave-active .relative {
  transition: transform 0.2s ease, opacity 0.2s ease;
}
.danger-modal-enter-from,
.danger-modal-leave-to {
  opacity: 0;
}
.danger-modal-enter-from .relative {
  transform: scale(0.95) translateY(-8px);
  opacity: 0;
}
.danger-modal-leave-to .relative {
  transform: scale(0.95) translateY(-8px);
  opacity: 0;
}
</style>

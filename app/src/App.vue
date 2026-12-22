<template>
  <UApp :toaster="{ position: isTouch ? 'top-center' : 'bottom-right' }">
    <div
      :class="[
        'flex flex-col items-center',
        'min-h-dvh select-none',
        'weight-default bg-neutral-950 font-mono text-white sm:pl-4',
      ]"
      :style="viewportStyle"
    >
      <div
        class="flex h-full w-full max-w-4xl flex-1 flex-col gap-4 px-4 sm:gap-8 sm:px-8"
      >
        <NavigationBar />
        <div
          class="flex h-full w-full flex-1 flex-col items-center justify-center"
        >
          <RouterView />
        </div>
        <Footer />
      </div>
    </div>
    <MergeModal v-model:open="mergeOpen" />
  </UApp>
</template>

<script setup lang="ts">
import MergeModal from "@/components/MergeModal.vue";
import NavigationBar from "@/components/navigation/NavigationBar.vue";
import { useVisualViewport } from "@/composables/visual-viewport";
import { useAuthStore } from "@/stores/auth";
import { hasPendingData } from "@/utils/merge";
import { clearAll, syncAll } from "@/utils/sync";
import Footer from "@/views/Footer.vue";
import UApp from "@nuxt/ui/components/App.vue";
import { useMediaQuery } from "@vueuse/core";
import { computed, ref, watch } from "vue";

const auth = useAuthStore();
const mergeOpen = ref(false);

const isTouch = useMediaQuery("(pointer: coarse)");
// fits the page above the keyboard on touch devices (iOS doesn't resize the page)
const viewport = useVisualViewport();
const viewportStyle = computed(() =>
  isTouch.value
    ? {
        minHeight: `${viewport.height.value}px`,
        transform: viewport.offsetTop.value
          ? `translateY(${viewport.offsetTop.value}px)`
          : undefined,
      }
    : undefined,
);

watch(
  () => auth.isAuthenticated,
  (next, prev) => {
    if (prev && !next) {
      clearAll();
    }
    if (next && !prev && hasPendingData()) {
      mergeOpen.value = true;
    } else {
      syncAll();
    }
  },
  { immediate: true },
);
</script>

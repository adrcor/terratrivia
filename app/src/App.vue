<template>
  <UApp>
    <div
      :class="[
        'flex flex-col items-center',
        'min-h-screen select-none',
        'weight-default bg-neutral-950 font-mono text-white sm:pl-4',
      ]"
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
import { useAuthStore } from "@/stores/auth";
import { hasPendingData } from "@/utils/merge";
import { clearAll, syncAll } from "@/utils/sync";
import Footer from "@/views/Footer.vue";
import UApp from "@nuxt/ui/components/App.vue";
import { ref, watch } from "vue";

const auth = useAuthStore();
const mergeOpen = ref(false);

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

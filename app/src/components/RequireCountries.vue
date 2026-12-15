<template>
  <slot v-if="geoStore.isReady" />
  <div
    v-else-if="geoStore.syncFailed"
    class="flex flex-col items-center gap-4 text-neutral-500"
  >
    <p>failed to load countries</p>
    <UButton color="neutral" variant="solid" @click="retry"> retry </UButton>
  </div>
  <Spinner v-else />
</template>

<script setup lang="ts">
import Spinner from "@/components/Spinner.vue";
import { useGeoStore } from "@/stores/geo";
import UButton from "@nuxt/ui/components/Button.vue";

const geoStore = useGeoStore();

function retry() {
  geoStore.sync();
}
</script>

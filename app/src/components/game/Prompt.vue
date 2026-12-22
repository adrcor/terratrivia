<template>
  <div
    class="weight-bold text-2xl text-neutral-300"
    :class="{ 'flex h-18 items-center sm:h-24': mode === 'flags' }"
    v-if="status === 'countdown'"
  >
    {{ countdown }}
  </div>
  <div
    class="weight-bold text-2xl text-neutral-300"
    v-else-if="pair && mode === 'capitals'"
  >
    {{ pair.prompt }}
  </div>
  <div
    class="weight-bold text-7xl text-neutral-300 sm:text-8xl"
    v-else-if="pair && mode === 'flags'"
  >
    {{ pair.prompt }}
  </div>
</template>

<script setup lang="ts">
import type { Mode, Pair } from "@/types/common";

defineProps<{
  status: "idle" | "countdown" | "running" | "done";
  countdown: number | null;
  pair: Pair | null;
  mode: Mode | null;
}>();
</script>

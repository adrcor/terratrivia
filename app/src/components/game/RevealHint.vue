<template>
  <div v-if="revealed" class="self-center text-lg text-neutral-500">
    {{ expected }}
  </div>
  <div
    v-else
    class="text-dimmed self-center text-lg transition-opacity duration-500"
    :class="{ 'opacity-0': !show }"
  >
    <TapHint
      v-if="isTouch"
      icon="anron-gestalt:bulb"
      text="to reveal the answer"
    />
    <span v-else
      >press <span class="text-default font-bold">/</span> to reveal the
      answer</span
    >
  </div>
</template>

<script setup lang="ts">
import TapHint from "@/components/game/TapHint.vue";
import { useMediaQuery } from "@vueuse/core";

defineProps<{
  expected: string;
  revealed: boolean;
  show: boolean;
}>();

const isTouch = useMediaQuery("(pointer: coarse)");
</script>

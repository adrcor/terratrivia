<template>
  <div v-if="revealed" class="self-center text-lg text-neutral-500">
    {{ expected }}
  </div>
  <div
    v-else
    class="text-dimmed self-center text-lg transition-opacity duration-500"
    :class="{ 'opacity-0': inGame ? !showReveal : !showStart }"
  >
    <template v-if="inGame">
      <TapHint
        v-if="isTouch"
        icon="anron-gestalt:bulb"
        text="to reveal the answer"
      />
      <span v-else
        >press <span class="text-default font-bold">/</span> to reveal the
        answer</span
      >
    </template>
    <template v-else>
      <TapHint
        v-if="isTouch"
        :icon="restart ? 'anron-gestalt:rotate-ccw' : 'anron-gestalt:play'"
        :text="restart ? 'to restart' : 'to start'"
      />
      <span v-else
        >press <span class="text-default font-bold">tab</span>
        {{ restart ? "to restart" : "to start" }}</span
      >
    </template>
  </div>
</template>

<script setup lang="ts">
import TapHint from "@/components/game/TapHint.vue";
import { useMediaQuery } from "@vueuse/core";
import { computed, onUnmounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    status: "idle" | "countdown" | "running" | "done";
    expected?: string;
    revealed?: boolean;
    showReveal?: boolean;
  }>(),
  { expected: "", revealed: false, showReveal: false },
);

const isTouch = useMediaQuery("(pointer: coarse)");
const restart = computed(() => props.status === "done");
const inGame = computed(
  () => props.status === "countdown" || props.status === "running",
);

const showStart = ref(false);
let startTimeout = 0;

watch(
  inGame,
  (playing) => {
    clearTimeout(startTimeout);
    showStart.value = false;
    if (!playing) {
      startTimeout = window.setTimeout(() => (showStart.value = true), 3000);
    }
  },
  { immediate: true },
);

onUnmounted(() => clearTimeout(startTimeout));
</script>

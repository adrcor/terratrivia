<template>
  <div class="weight-bold text-2xl text-neutral-500">
    {{ trialResult.mode }} - {{ trialResult.region }}
  </div>
  <div class="flex flex-row items-center justify-between gap-4">
    <div class="weight-bold text-2xl text-neutral-500">
      {{ trialResult.correct }}/{{ trialResult.length }} -
    </div>
    <div class="weight-bold text-2xl text-neutral-500">
      {{ Math.floor((trialResult.correct / trialResult.length) * 100) }}% -
    </div>
    <div class="weight-bold text-2xl text-neutral-500">
      {{ formatSeconds(trialResult.time) }}s
    </div>
  </div>
  <div v-if="diff" class="flex flex-row items-baseline gap-3">
    <div
      class="weight-bold text-xl"
      :class="{
        'text-green-300': diff.better === true,
        'text-red-300': diff.better === false,
        'text-neutral-500': diff.better === null,
      }"
    >
      {{ diff.text }}
    </div>
    <div v-if="diff.better" class="text-base text-green-300">new best!</div>
  </div>
</template>

<script setup lang="ts">
import type { TrialResult, TrialResultLocal } from "@/types/trial";
import { formatSeconds } from "@/utils/time";
import { computed } from "vue";

const props = defineProps<{
  trialResult: TrialResult | TrialResultLocal;
  previousBest?: { correct: number; time: number } | null;
}>();

// same ranking as highscores: correct answers first, then time
const diff = computed(() => {
  const best = props.previousBest;
  if (!best) return null;
  const correct = props.trialResult.correct - best.correct;
  if (correct !== 0) {
    return { text: `${correct > 0 ? "+" : ""}${correct}`, better: correct > 0 };
  }
  const time = props.trialResult.time - best.time;
  if (time === 0) return { text: "=", better: null };
  return {
    text: `${time > 0 ? "+" : "-"}${formatSeconds(Math.abs(time))}s`,
    better: time < 0,
  };
});
</script>

<template>
  <div class="flex flex-row items-center justify-center gap-8">
    <SingleMetric
      icon="anron-gestalt:verified"
      :label="best ? `${best.correct}/${best.length}` : '--'"
      tooltip="best result"
    />
    <SingleMetric
      icon="anron-gestalt:timer"
      :label="best ? `${formatSeconds(best.time)}s` : '--'"
      tooltip="best time"
    />
  </div>
</template>

<script setup lang="ts">
import SingleMetric from "@/components/practice/SingleMetric.vue";
import { useSettingsStore } from "@/stores/settings";
import { useTrialStore } from "@/stores/trial";
import { formatSeconds } from "@/utils/time";
import { computed } from "vue";

const settings = useSettingsStore();
const trialStore = useTrialStore();

const best = computed(() =>
  trialStore.highscores.find(
    (h) => h.mode === settings.mode && h.region === settings.region,
  ),
);
</script>

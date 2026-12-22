<template>
  <FadeTransition>
    <div
      v-if="trial.status.value === 'done' && trialStore.latest"
      key="done"
      class="flex w-full flex-col items-center gap-4"
    >
      <Result :trialResult="trialStore.latest" :previous-best="previousBest" />
      <Controls status="done" @start="start" @stop="reset" />
      <GameHint status="done" />
    </div>
    <div
      v-else-if="trial.status.value === 'idle'"
      key="idle"
      class="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:min-w-96"
    >
      <Options />
      <Best />
      <Controls status="idle" @start="start" />
      <GameHint status="idle" />
    </div>
    <div
      v-else
      key="active"
      class="flex w-full flex-col items-center justify-center gap-2 text-white sm:w-auto sm:min-w-96"
    >
      <Metrics
        :timer="timer.timer.value"
        :correct="trial.metrics.value.correct"
        :error="trial.metrics.value.error"
        :length="trial.metrics.value.length"
      />
      <Prompt
        :status="trial.status.value"
        :countdown="trial.countdown.value"
        :pair="trial.pair.value"
        :mode="trial.mode.value"
      />
      <GameInput
        class="w-full"
        :expected="trial.pair.value?.expected || ''"
        @answer="onAnswer"
        v-model:revealed="revealed"
        v-model:show-reveal-hint="showRevealHint"
      />
      <Controls
        :status="trial.status.value"
        @start="start"
        @stop="reset"
        @reveal="revealed = true"
      />
      <GameHint
        class="mb-16"
        :expected="trial.pair.value?.expected || ''"
        :revealed="revealed"
        :status="trial.status.value"
        :show-reveal="showRevealHint"
      />
    </div>
  </FadeTransition>
  <KeyboardProxy ref="keyboardProxy" />
</template>

<script setup lang="ts">
import FadeTransition from "@/components/FadeTransition.vue";
import Controls from "@/components/game/Controls.vue";
import GameHint from "@/components/game/GameHint.vue";
import GameInput from "@/components/game/GameInput.vue";
import KeyboardProxy from "@/components/game/KeyboardProxy.vue";
import Options from "@/components/game/Options.vue";
import Prompt from "@/components/game/Prompt.vue";
import Best from "@/components/trial/Best.vue";
import Metrics from "@/components/trial/Metrics.vue";
import Result from "@/components/trial/Result.vue";
import { useKeydown } from "@/composables/keydown";
import { useTimer } from "@/composables/timer";
import { useTrial } from "@/composables/trial";
import { useSettingsStore } from "@/stores/settings";
import { useStatusStore } from "@/stores/status";
import { useTrialStore } from "@/stores/trial";
import type { InputAnswer } from "@/types/common";
import { onUnmounted, ref, useTemplateRef, watch } from "vue";

const timer = useTimer();
const trial = useTrial();
const trialStore = useTrialStore();
const settings = useSettingsStore();
const statusStore = useStatusStore();
// taken when a run starts: once saved, a new best replaces the highscore
const previousBest = ref<{ correct: number; time: number } | null>(null);
const revealed = ref(false);
const showRevealHint = ref(false);
const keyboardProxy = useTemplateRef("keyboardProxy");

useKeydown({
  Tab: { handler: start, preventDefault: true, stopPropagation: true },
  Escape: reset,
});

async function start() {
  keyboardProxy.value?.focus();
  if (trial.status.value == "countdown") {
    return;
  }
  reset();
  const best = trialStore.highscores.find(
    (h) => h.mode === settings.mode && h.region === settings.region,
  );
  previousBest.value = best ? { correct: best.correct, time: best.time } : null;
  await trial.start(settings.mode, settings.region);
  if (trial.status.value === "running") {
    timer.start();
  }
}

watch(
  () => trial.status.value === "done",
  (done) => (statusStore.handlesEscape = done),
);
onUnmounted(() => (statusStore.handlesEscape = false));

function reset() {
  timer.reset();
  trial.reset();
}

function onAnswer(answer: InputAnswer) {
  const result = trial.answer(answer);
  if (result.isErr()) {
    console.error(result.error);
  }
}
</script>

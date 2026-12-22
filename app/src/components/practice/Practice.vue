<template>
  <FadeTransition>
    <div
      v-if="practice.status.value === 'idle'"
      key="idle"
      class="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:min-w-96"
    >
      <Options />
      <Metrics :practice="practice" />
      <Grid :unit="practice.unit.value" />
      <Controls status="idle" @start="start" />
      <GameHint status="idle" />
    </div>
    <div
      v-else
      key="active"
      class="flex w-full flex-col items-center justify-center gap-2 sm:w-auto sm:min-w-96"
    >
      <Prompt
        :status="practice.status.value"
        :countdown="practice.countdown.value"
        :pair="practice.pair.value"
        :mode="practice.mode.value"
      />
      <GameInput
        :expected="practice.pair.value?.expected || ''"
        @answer="onAnswer"
        v-model:revealed="revealed"
        v-model:show-reveal-hint="showRevealHint"
      />
      <Controls
        :status="practice.status.value"
        @start="start"
        @stop="reset"
        @reveal="revealed = true"
      />
      <GameHint
        :expected="practice.pair.value?.expected || ''"
        :revealed="revealed"
        :status="practice.status.value"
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
import Grid from "@/components/practice/Grid.vue";
import Metrics from "@/components/practice/Metrics.vue";
import { useKeydown } from "@/composables/keydown";
import { usePractice } from "@/composables/practice";
import type { InputAnswer } from "@/types/common";
import { ref, useTemplateRef } from "vue";

const practice = usePractice();
const revealed = ref(false);
const showRevealHint = ref(false);
const keyboardProxy = useTemplateRef("keyboardProxy");

useKeydown({
  Tab: { handler: start, preventDefault: true, stopPropagation: true },
  Escape: reset,
});

async function start() {
  keyboardProxy.value?.focus();
  if (practice.status.value == "countdown") {
    return;
  }
  const result = await practice.start();
  if (result.isErr()) {
    console.error(result.error);
  }
}

function reset() {
  practice.reset();
}

function onAnswer(answer: InputAnswer) {
  const result = practice.answer(answer);
  if (result.isErr()) {
    console.error(result.error);
  } else if (result.value) {
    reset();
  }
}
</script>

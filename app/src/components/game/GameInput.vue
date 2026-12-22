<template>
  <!-- not v-model: it waits for a keyboard's word in progress to be finished,
  so some keyboards (Samsung) would only validate an answer after a space -->
  <input
    ref="refInput"
    class="weight-bold h-12 w-full rounded-md px-4 text-center text-xl text-neutral-300 caret-neutral-300 outline-none"
    @blur="focus"
    @paste.prevent
    :value="message"
    @input="message = ($event.target as HTMLInputElement).value"
    placeholder=""
    autocomplete="off"
    autocorrect="off"
    autocapitalize="off"
    spellcheck="false"
  />
</template>

<script setup lang="ts">
import type { InputAnswer } from "@/types/common";
import { onMounted, ref, watch } from "vue";

const message = ref("");
const refInput = ref<HTMLInputElement>();

let startingTime = 0;
let reactionTime = 0;
let totalTime = 0;
let promptTimeout = 0;
const revealed = defineModel<boolean>("revealed", { default: false });
const showRevealHint = defineModel<boolean>("showRevealHint", {
  default: false,
});

const props = defineProps<{
  expected: string;
}>();

const emit = defineEmits<{
  (e: "answer", result: InputAnswer): void;
}>();

watch(
  () => props.expected,
  () => {
    reset();
    startingTime = Date.now();
    schedulePrompt();
  },
);

watch(message, (newVal: string) => {
  if (props.expected.length === 0) {
    message.value = "";
    return;
  }
  // a leading whitespace is barely visible, and would invalidate the answer
  if (newVal !== newVal.trimStart()) {
    message.value = newVal.trimStart();
    return;
  }
  if (newVal.slice(-1) === "/") {
    revealed.value = true;
    message.value = message.value.replace("/", "");
    return;
  }
  showRevealHint.value = false;
  schedulePrompt();
  // typing starts with the first character, and restarts if the input is cleared
  if (newVal.length === 0) {
    reactionTime = 0;
    return;
  }
  if (reactionTime === 0) {
    reactionTime = Date.now() - startingTime;
  }
  if (normalize(newVal) === normalize(props.expected)) {
    totalTime = Date.now() - startingTime;
    const inputResult: InputAnswer = {
      answer: props.expected,
      valid: !revealed.value,
      reaction_time: reactionTime,
      typing_time: totalTime - reactionTime,
    };
    emit("answer", inputResult);
  }
});

onMounted(() => {
  focus();
});

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function focus() {
  refInput.value?.focus();
}

function reset() {
  message.value = "";
  revealed.value = false;
  showRevealHint.value = false;
  startingTime = 0;
  reactionTime = 0;
  totalTime = 0;
  clearTimeout(promptTimeout);
}

function schedulePrompt() {
  clearTimeout(promptTimeout);
  if (props.expected.length === 0) {
    return;
  }
  promptTimeout = window.setTimeout(() => {
    showRevealHint.value = true;
  }, 3000);
}
</script>

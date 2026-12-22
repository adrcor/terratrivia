<template>
  <!-- iOS only opens the keyboard for an input focused during a tap: this one
  keeps it open until the game input is shown and takes the focus -->
  <input
    ref="input"
    class="pointer-events-none fixed size-0 opacity-0"
    tabindex="-1"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import { useTemplateRef } from "vue";

const input = useTemplateRef("input");

defineExpose({ focus: () => input.value?.focus() });
</script>

<template>
  <span>
    tap
    <Icon :icon="icon" class="inline size-6 align-[-5px] text-neutral-300" />
    {{ text }}
  </span>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";

defineProps<{ icon: string; text: string }>();
</script>

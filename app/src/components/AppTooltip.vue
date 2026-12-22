<template>
  <UTooltip
    :disabled="disabled || isTouch"
    :delay-duration="delay"
    :content="{ side }"
    :ui="{ content: 'h-fit gap-2 text-sm font-mono' }"
  >
    <slot />
    <template #content>
      <span class="text-neutral-200">{{ label }}</span>
      <kbd
        v-if="kbd"
        class="ring-default rounded-sm px-1.5 font-mono text-neutral-300 ring"
      >
        {{ kbd }}
      </kbd>
    </template>
  </UTooltip>
</template>

<script setup lang="ts">
import UTooltip from "@nuxt/ui/components/Tooltip.vue";
import { useMediaQuery } from "@vueuse/core";

withDefaults(
  defineProps<{
    label: string;
    kbd?: string;
    side?: "top" | "bottom" | "left" | "right";
    delay?: number;
    disabled?: boolean;
  }>(),
  { side: "bottom", delay: 200, disabled: false },
);

const isTouch = useMediaQuery("(pointer: coarse)");
</script>

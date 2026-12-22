<template>
  <!-- tooltips don't open on touch: a popover opens on tap instead -->
  <component :is="isTouch ? UPopover : UTooltip" v-bind="wrapperProps">
    <div
      class="m-1 flex size-8 flex-col items-center justify-center rounded-xs select-none"
      :style="{ backgroundColor: tileColor }"
    >
      {{ cca2.toLowerCase() }}
    </div>
    <template #content>
      <div
        class="flex flex-col gap-2 self-center text-center font-mono text-sm"
      >
        <div class="flex w-full flex-row justify-center px-2">
          <span class="text-neutral-200">{{ header }}</span>
        </div>
        <div class="flex flex-row gap-4" v-if="metrics.length">
          <div
            v-for="m in metrics"
            :key="m.label"
            class="flex flex-1 flex-col rounded-sm px-2 py-0.5 text-sm"
            :style="{ backgroundColor: boxColor(m.score) }"
          >
            <div>{{ m.label }}</div>
            <div class="flex flex-row justify-between gap-4">
              <span>{{ m.value }}</span>
              <span>{{ m.score }}%</span>
            </div>
          </div>
        </div>
      </div>
    </template>
  </component>
</template>

<script setup lang="ts">
import UPopover from "@nuxt/ui/components/Popover.vue";
import UTooltip from "@nuxt/ui/components/Tooltip.vue";
import { useMediaQuery } from "@vueuse/core";
import { computed } from "vue";

defineProps<{
  cca2: string;
  tileColor: string;
  header: string;
  metrics: Array<{ label: string; value: string; score: number }>;
  boxColor: (score: number) => string;
}>();

const isTouch = useMediaQuery("(pointer: coarse)");
const wrapperProps = computed(() =>
  isTouch.value
    ? {
        content: { side: "bottom" as const },
        ui: { content: "h-fit rounded-sm px-2.5 py-1 shadow-sm" },
      }
    : {
        delayDuration: 100,
        content: { side: "bottom" as const },
        ui: { content: "h-fit" },
        disableClosingTrigger: true,
      },
);
</script>

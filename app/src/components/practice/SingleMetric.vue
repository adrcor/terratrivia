<template>
  <UPopover
    v-if="isTouch && tooltip"
    :ui="{
      content: 'h-fit rounded-sm px-2.5 py-1 font-mono text-sm shadow-sm',
    }"
  >
    <Metric :icon="icon" :label="label" />
    <template #content>
      <span class="text-neutral-200">{{ tooltip }}</span>
    </template>
  </UPopover>
  <AppTooltip v-else :label="tooltip ?? ''" :delay="100" :disabled="!tooltip">
    <Metric :icon="icon" :label="label" />
  </AppTooltip>
</template>

<script setup lang="ts">
import AppTooltip from "@/components/AppTooltip.vue";
import { Icon } from "@iconify/vue";
import UPopover from "@nuxt/ui/components/Popover.vue";
import { useMediaQuery } from "@vueuse/core";
import { h } from "vue";

const props = defineProps<{
  icon: string;
  label: string;
  tooltip?: string;
}>();

const isTouch = useMediaQuery("(pointer: coarse)");

const Metric = (p: { icon: string; label: string }) =>
  h(
    "div",
    {
      class:
        "text-muted hover:text-default flex flex-row items-center gap-2 transition-colors duration-100",
    },
    [h(Icon, { icon: p.icon, class: "size-6" }), h("div", p.label)],
  );
</script>

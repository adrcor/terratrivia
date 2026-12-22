<template>
  <AppTooltip :label="tooltip ?? ''" :delay="100" :disabled="!tooltip">
    <div
      class="text-muted hover:text-default flex flex-row items-center gap-2 transition-colors duration-100"
    >
      <Icon :icon="icon" class="size-6" />
      <div>
        {{ label }}
      </div>
    </div>
  </AppTooltip>
</template>

<script setup lang="ts">
import AppTooltip from "@/components/AppTooltip.vue";
import { Icon } from "@iconify/vue";

const props = defineProps<{
  icon: string;
  label: string;
  tooltip?: string;
}>();
</script>

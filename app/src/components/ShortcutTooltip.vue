<template>
  <AppTooltip :label="text" :kbd="kbd" :side="side">
    <slot />
  </AppTooltip>
</template>

<script setup lang="ts">
import AppTooltip from "@/components/AppTooltip.vue";
import { onMounted, onUnmounted } from "vue";

const props = withDefaults(
  defineProps<{
    text: string;
    kbd: string;
    side?: "top" | "bottom" | "left" | "right";
    enabled?: boolean;
  }>(),
  { side: "right", enabled: true },
);

const emit = defineEmits<{ trigger: [] }>();

function listener(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  if (event.key === props.kbd && props.enabled) emit("trigger");
}

onMounted(() => window.addEventListener("keydown", listener));
onUnmounted(() => window.removeEventListener("keydown", listener));
</script>

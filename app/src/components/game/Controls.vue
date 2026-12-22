<template>
  <!-- mousedown.prevent keeps the focus, and the keyboard, on the game input -->
  <div
    class="flex flex-row items-center justify-center gap-4"
    @mousedown.prevent
  >
    <AppTooltip :label="started ? 'restart' : 'start'" kbd="tab">
      <UButton
        color="neutral"
        variant="ghost"
        class="text-neutral-400"
        size="xl"
        square
        :aria-label="started ? 'restart' : 'start'"
        @click="emit('start')"
      >
        <Icon
          :icon="started ? 'anron-gestalt:rotate-ccw' : 'anron-gestalt:play'"
          class="size-6"
        />
      </UButton>
    </AppTooltip>
    <template v-if="started">
      <AppTooltip :label="status === 'done' ? 'back' : 'stop'" kbd="esc">
        <UButton
          color="neutral"
          variant="ghost"
          class="text-neutral-400"
          size="xl"
          square
          :aria-label="status === 'done' ? 'back' : 'stop'"
          @click="emit('stop')"
        >
          <Icon icon="anron-gestalt:cross" class="size-6" />
        </UButton>
      </AppTooltip>
      <AppTooltip v-if="inGame" label="reveal" kbd="/">
        <UButton
          color="neutral"
          variant="ghost"
          class="text-neutral-400"
          size="xl"
          square
          aria-label="reveal the answer"
          :disabled="status !== 'running'"
          @click="emit('reveal')"
        >
          <Icon icon="anron-gestalt:bulb" class="size-6" />
        </UButton>
      </AppTooltip>
    </template>
  </div>
</template>

<script setup lang="ts">
import AppTooltip from "@/components/AppTooltip.vue";
import { Icon } from "@iconify/vue";
import UButton from "@nuxt/ui/components/Button.vue";
import { computed } from "vue";

const props = defineProps<{
  status: "idle" | "countdown" | "running" | "done";
}>();

const emit = defineEmits<{ start: []; stop: []; reveal: [] }>();

const started = computed(() => props.status !== "idle");
const inGame = computed(
  () => props.status === "countdown" || props.status === "running",
);
</script>

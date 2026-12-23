<template>
  <div
    class="flex h-16 w-full flex-row items-center justify-around gap-2 transition-opacity duration-300"
    :class="{
      'opacity-0': status.running,
      'opacity-100': !status.running,
      // frees the room taken by the keyboard on phones
      hidden: status.running && isTouch,
    }"
  >
    <Link
      icon="anron-gestalt:email"
      label="contact"
      to="mailto:contact@terratrivia.app"
      size="sm"
    />
    <Link icon="anron-gestalt:shield" label="privacy" to="/privacy" size="sm" />
    <Link
      icon="anron-gestalt:code"
      :label="VERSION"
      to="https://github.com/adrcor/terratrivia"
      size="sm"
    />
  </div>
</template>

<script setup lang="ts">
import Link from "@/components/Link.vue";
import { VERSION } from "@/env";
import { useStatusStore } from "@/stores/status";
import { useMediaQuery } from "@vueuse/core";

const status = useStatusStore();
const isTouch = useMediaQuery("(pointer: coarse)");
</script>

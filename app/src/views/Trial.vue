<template>
  <div class="flex h-full flex-col items-center justify-center gap-2">
    <RequireCountries>
      <Trial />
    </RequireCountries>
  </div>
</template>

<script setup lang="ts">
import RequireCountries from "@/components/RequireCountries.vue";
import Trial from "@/components/trial/Trial.vue";
</script>

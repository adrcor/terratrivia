<template>
  <div class="flex h-full flex-col items-center justify-center gap-2">
    <RequireCountries>
      <Practice />
    </RequireCountries>
  </div>
</template>

<script setup lang="ts">
import RequireCountries from "@/components/RequireCountries.vue";
import Practice from "@/components/practice/Practice.vue";
</script>

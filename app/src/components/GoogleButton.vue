<template>
  <UButton
    color="neutral"
    variant="outline"
    class="w-84 max-w-full justify-center"
    :loading="loading"
    @click="onClick"
  >
    <GoogleLogo />
    continue with Google
  </UButton>
</template>

<script setup lang="ts">
import GoogleLogo from "@/components/GoogleLogo.vue";
import { useAuthStore } from "@/stores/auth";
import { notifyError } from "@/utils/toast";
import UButton from "@nuxt/ui/components/Button.vue";
import { ref } from "vue";

const auth = useAuthStore();
const loading = ref(false);

async function onClick() {
  loading.value = true;
  // on success, the browser leaves for Google's page
  const result = await auth.signInWithGoogle();
  if (result.isErr()) {
    loading.value = false;
    notifyError(result.error, "Google sign-in didn't work");
  }
}
</script>

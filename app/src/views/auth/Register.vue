<template>
  <div class="flex flex-col items-center justify-center gap-2">
    <UForm
      class="flex w-84 max-w-full flex-col items-center justify-center gap-2 rounded-lg"
      :schema="schema"
      :state="state"
      @submit="onSubmit"
    >
      <h1 class="weight-bold text-2xl">register</h1>
      <UFormField label="email" name="email" class="w-full">
        <UInput
          v-model="state.email"
          placeholder="email"
          autofocus
          class="w-full"
        />
        <template #error="{ error }">
          <ErrorMessage :message="error" />
        </template>
      </UFormField>
      <UFormField label="password" name="password" class="w-full">
        <UInput
          v-model="state.password"
          placeholder="********"
          type="password"
          class="w-full"
        />
        <template #error="{ error }">
          <ErrorMessage :message="error" />
        </template>
      </UFormField>
      <div class="flex w-full flex-row items-center justify-between">
        <Link to="/login" label="login" />
        <UButton
          type="submit"
          color="neutral"
          variant="solid"
          label="register"
        />
      </div>
    </UForm>
    <GoogleButton />
    <ErrorMessage :message="errorMsg" class="w-84 max-w-full text-center" />
  </div>
</template>

<script setup lang="ts">
import ErrorMessage from "@/components/ErrorMessage.vue";
import GoogleButton from "@/components/GoogleButton.vue";
import Link from "@/components/Link.vue";
import { useRouter } from "@/router";
import { useAuthStore } from "@/stores/auth";
import { notifyError } from "@/utils/toast";
import UButton from "@nuxt/ui/components/Button.vue";
import UForm from "@nuxt/ui/components/Form.vue";
import UFormField from "@nuxt/ui/components/FormField.vue";
import UInput from "@nuxt/ui/components/Input.vue";
import { reactive, ref } from "vue";
import { z } from "zod";

const auth = useAuthStore();
const router = useRouter();
const schema = z.object({
  email: z.email("invalid email"),
  password: z
    .string("password is required")
    .min(8, "must be at least 8 characters"),
});

type Schema = z.infer<typeof schema>;

const state = reactive<Partial<Schema>>({
  email: undefined,
  password: undefined,
});

const errorMsg = ref("");

async function onSubmit() {
  const result = await auth.signUp(state.email ?? "", state.password ?? "");
  result.match(
    () => router.push({ name: "home" }),
    (error) => {
      if (error.tag === "network_error") {
        notifyError(error);
        return;
      }
      errorMsg.value = error.message.split(": ")[1] ?? "";
    },
  );
}
</script>

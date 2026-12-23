<template>
  <article
    class="flex w-full max-w-2xl flex-1 flex-col gap-8 py-8 text-sm leading-6 text-neutral-400 select-text"
  >
    <header class="flex flex-col gap-1">
      <h1 class="weight-bold text-2xl text-neutral-200">privacy policy</h1>
      <p class="text-neutral-500">last updated {{ UPDATED }}</p>
    </header>

    <p>
      terratrivia is run by an independent developer you can reach at
      <a :href="`mailto:${CONTACT}`" class="text-neutral-200 underline">{{
        CONTACT
      }}</a
      >.
    </p>

    <section class="flex flex-col gap-2">
      <h2 class="weight-bold text-lg text-neutral-200">data collection</h2>
      <ul class="list-disc pl-5">
        <li>
          to sign you in: your email, and your password (hashed: we can't read
          it) or your Google account's id & email.
        </li>
        <li>trial results and progress data.</li>
        <li>
          your IP address and your browser's name, for each signed-in session.
        </li>
      </ul>
      <p>
        without an account, your progress stays in your browser's local storage.
      </p>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="weight-bold text-lg text-neutral-200">data visibility</h2>
      <p>your results and progress are only visible to you.</p>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="weight-bold text-lg text-neutral-200">cookies</h2>
      <p>
        only sign-in cookies. your browser also caches some data for faster page
        loads.
      </p>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="weight-bold text-lg text-neutral-200">
        infrastructure providers
      </h2>
      <ul class="list-disc pl-5">
        <li>Hetzner: server, database, and encrypted backups, in Europe.</li>
        <li>Cloudflare: website hosting.</li>
        <li>Resend: email delivery.</li>
        <li>Fastmail: email inbox.</li>
        <li>Google: signing in with Google accounts.</li>
      </ul>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="weight-bold text-lg text-neutral-200">data retention</h2>
      <ul class="list-disc pl-5">
        <li>account and progress data: until you ask us to delete them.</li>
        <li>
          session data: a week after your last visit, or until you sign out.
        </li>
        <li>server logs: two weeks.</li>
        <li>backups: 30 days.</li>
      </ul>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="weight-bold text-lg text-neutral-200">data access</h2>
      <p>
        you can ask for a copy of your data, or request it to be corrected or
        deleted by writing to
        <a :href="`mailto:${CONTACT}`" class="text-neutral-200 underline">{{
          CONTACT
        }}</a>
        from your account's email.
      </p>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="weight-bold text-lg text-neutral-200">age</h2>
      <p>terratrivia is for people aged 13 and over.</p>
    </section>
  </article>
</template>

<script setup lang="ts">
const UPDATED = "december 23, 2026";
const CONTACT = "contact@terratrivia.app";
</script>

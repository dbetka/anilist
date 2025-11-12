<script setup lang="ts">
</script>

<template>
  <h1>Hello App!</h1>
  <nav>
    <RouterLink to="/">Go to Home</RouterLink>
    <RouterLink to="/about">Go to About</RouterLink>
  </nav>
  <main class="p-4">
    <RouterView />
  </main>
</template>

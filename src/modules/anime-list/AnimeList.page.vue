<script setup lang="ts">
import AnimeListItem from "./components/AnimeListItem.vue";
</script>

<template>
  <div class="grid gap-y-4">
    <h1>Search Anime</h1>
    <div>
      <input type="text" placeholder="Search for an anime..." />
      <button>Search</button>
    </div>
    <div>
      <!-- Anime list will be displayed here -->
      <ul>
        <AnimeListItem />
      </ul>
    </div>
  </div>
</template>

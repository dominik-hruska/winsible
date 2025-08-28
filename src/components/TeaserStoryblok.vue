<template>
  <div class="container">
    <select v-model="$i18n.locale">
      <option value="en">{{ $t("common.languages.english") }}</option>
      <option value="cs">{{ $t("common.languages.czech") }}</option>
    </select>
    <h1 v-if="story">{{ story.headline }}</h1>
    <h1>{{ $t("lang") }}</h1>

    <h2 v-if="story">{{ story.headline }}</h2>
    <h3 v-if="story">{{ story.headline }}</h3>
    <h6 v-if="story">{{ story.headline }}</h6>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import Storyblok from "../services/storyblok";

const story = ref(null);

onMounted(async () => {
  try {
    const response = await Storyblok.get("cdn/stories/home", {
      version: "draft", // or 'published'
    });
    story.value = response.data.story.content;
  } catch (error) {
    console.error("Error fetching body data:", error);
  }
});
</script>

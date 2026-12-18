<template>
  <Preloader v-if="showLoader" @done="showLoader = false" />
  <ScrollProgress />
  <Header :scroll-to-section="scrollToSection" />
  <!-- <TeaserStoryblok /> -->
  <Page :key="locale" />
  <Cursor v-if="hasCursor" />
</template>

<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import Header from "./components/Header.vue";
import Page from "./components/Page.vue";
import Preloader from "./components/Preloader.vue";
import ScrollProgress from "./components/ScrollProgress.vue";
import Cursor from "./components/Cursor.vue";
// import TeaserStoryblok from "./components/TeaserStoryblok.vue";
import { motion, prefersReduced, hasFinePointer, scrollToSection } from "./motion/core";

const { locale } = useI18n();

const reduced = prefersReduced();

if (reduced) {
  motion.ready = true;
  motion.introPlayed = true;
  motion.starLanded = true;
}

const showLoader = ref(!reduced);
const hasCursor = hasFinePointer() && !reduced;
</script>

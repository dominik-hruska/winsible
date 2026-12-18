<template>
  <main class="page" ref="root">
    <Intro />
    <Quote data-theme="light" />
    <ProjectsList data-theme="light" data-section="projects" />
    <Philosophy data-theme="orange" />
    <Logos data-theme="light" />

    <div class="finale">
      <Contact data-theme="beige" data-section="contact" />
      <Footer data-theme="dark" />
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import Intro from "./Intro.vue";
import Quote from "./Quote.vue";
import ProjectsList from "./ProjectsList.vue";
import Philosophy from "./Philosophy.vue";
import Logos from "./Logos.vue";
import Contact from "./Contact.vue";
import Footer from "./Footer.vue";
import { gsap, ScrollTrigger } from "@/motion/core";
import { createThemeZones } from "@/motion/theme";

// Re-mounted on every language switch (keyed by locale in App.vue), so all
// scroll animations are rebuilt against the new text.

const root = ref(null);

let ctx;
let alive = true;

onMounted(() => {
  if (!document.documentElement.classList.contains("has-flow")) return;

  let zones;
  ctx = gsap.context(() => {
    zones = createThemeZones(root.value);
  }, root.value);

  ScrollTrigger.refresh();
  zones.syncNow();

  // Text metrics change once Inter arrives – measure everything again.
  document.fonts?.ready.then(() => {
    if (!alive) return;
    ScrollTrigger.refresh();
    zones.syncNow();
  });
});

onBeforeUnmount(() => {
  alive = false;
  ctx?.revert();
});
</script>

<style lang="scss" scoped>
.page {
  overflow-x: clip;
}
</style>

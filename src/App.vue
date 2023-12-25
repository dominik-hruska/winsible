<template>
  <div class="stack-120">
    <TeaserStoryblok />

    <div>
      <Teaser />

      <Skills />
    </div>

    <Quote />

    <ProjectsList />

    <Philosophy />

    <div>
      <Contact />

      <Footer />
    </div>
  </div>
</template>

<script setup>
import Quote from "./components/Quote.vue";
import Footer from "./components/Footer.vue";
import TeaserStoryblok from "./components/TeaserStoryblok.vue";
import Teaser from "./components/Teaser.vue";
import Contact from "./components/Contact.vue";
import Skills from "./components/Skills.vue";
import Philosophy from "./components/Philosophy.vue";
import ProjectsList from "./components/ProjectsList.vue";
</script>

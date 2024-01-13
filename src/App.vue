<template>
  <div>
    <Header :scroll-to-section="scrollToSection" />
    <!-- <TeaserStoryblok /> -->

    <div class="padding-top stack">
      <div>
        <Teaser />

        <Skills ref="aboutRef" />
      </div>

      <Quote />

      <ProjectsList class="project-list" ref="projectsListRef" />

      <Philosophy />

      <Logos />

      <div>
        <Contact ref="contactRef" />

        <Footer :scroll-to-section="scrollToSection" />
      </div>
    </div>
  </div>
</template>

<script setup>
import Quote from "./components/Quote.vue";
import Footer from "./components/Footer.vue";
// import TeaserStoryblok from "./components/TeaserStoryblok.vue";
import Teaser from "./components/Teaser.vue";
import Contact from "./components/Contact.vue";
import Skills from "./components/Skills.vue";
import Philosophy from "./components/Philosophy.vue";
import ProjectsList from "./components/ProjectsList.vue";
import Header from "./components/Header.vue";
import Logos from "./components/Logos.vue";
import { ref } from "vue";

const aboutRef = ref(null);
const projectsListRef = ref(null);
const contactRef = ref(null);

const sectionRefs = {
  about: aboutRef,
  projects: projectsListRef,
  contact: contactRef,
};

const scrollToSection = (sectionName) => {
  const sectionComponent = sectionRefs[sectionName];
  if (sectionComponent && sectionComponent.value) {
    const element = sectionComponent.value.$el || sectionComponent.value;
    element.scrollIntoView({ behavior: "smooth" });
  }
};
</script>

<style lang="scss" scoped>
.padding-top {
  padding-top: $space-120;

  @media (min-width: $media-lg) {
    padding-top: $space-240;
  }
}
</style>

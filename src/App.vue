<template>
  <div class="stack-120">
    <Teaser />

    <Quote />

    <div>
      <Contact />

      <Footer />
    </div>
  </div>
</template>

<script setup>
import Quote from "./components/Quote.vue";
import Footer from "./components/Footer.vue";
import Teaser from "./components/Teaser.vue";
import Contact from "./components/Contact.vue";
</script>

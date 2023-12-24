<template>
  <div class="bg-blue-grey">
    <div class="footer-container color-white container">
      <div>
        <p class="title">Navigation</p>
        <div v-for="item in nav" :key="item.text" class="items">
          <p>{{ item.text }}</p>
        </div>
      </div>

      <div>
        <p class="title">Talk to us</p>
        <div v-for="item in social" :key="item.text" class="items">
          <p>{{ item.text }}</p>
        </div>
      </div>
    </div>

    <div class="resize color-white">winsible</div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const nav = ref([
  { text: "Lorem ipsum dolor sit amet" },
  { text: "Consectetur adipiscing elit" },
  { text: "Sed do eiusmod tempor" },
  { text: "Incididunt ut labore et dolore" },
  { text: "Magna aliqua" },
]);

const social = ref([
  { text: "Doro ipsum dolor sit amet" },
  { text: "Consectetur adipiscing elit" },
  { text: "Sed do eiusmod tempor" },
  { text: "Incididunt ut labore et dolore" },
  { text: "Magna aliqua" },
]);
</script>

<style lang="scss" scoped>
.footer-container {
  display: flex;
  flex-direction: column;
  gap: $space-48;
  padding-top: $space-64;

  @media (min-width: $media-md) {
    flex-direction: row;
  }

  @media (min-width: $media-xl) {
    gap: $space-64;
    margin-bottom: $space-120;
  }
}

.title {
  font-weight: $semibold-weight;
}

.items p {
  margin-bottom: $space-8;
}

.resize {
  font-size: 24vw;
  white-space: nowrap;
  overflow: hidden;
  line-height: 0.8;
  text-align: center;
  font-weight: $medium-weight;
}
</style>

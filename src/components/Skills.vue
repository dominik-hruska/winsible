<template>
  <div class="bg-black">
    <div class="skills-container container">
      <div class="titles color-white">
        <p>Full - service agency</p>
        <p>Prague / Brno</p>
      </div>

      <div v-for="item in items" :key="item" class="items color-white">
        <h4>{{ item.title }}</h4>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
  { title: "communications" },
  { title: "cross-sell, Up-sell" },
  { title: "customer Experience" },
  { title: "litigation" },
  { title: "investigation" },
  { title: "foundations & Philanthropy" },
  { title: "...and anything else" },
]);
</script>

<style lang="scss" scoped>
.skills-container {
  padding: $space-32 0;

  @media (min-width: $media-xl) {
    padding: $space-48 0;
  }
}

.titles {
  display: flex;
  flex-direction: column;
  margin-bottom: $space-24;

  @media (min-width: $media-lg) {
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: $space-32;
  }

  p {
    margin-bottom: 0;
  }
}

.items {
  margin-bottom: $space-16;

  &:not(:last-child) {
    border-bottom: 1px solid #b9b1ac;
  }

  @media (min-width: $media-lg) {
    margin-bottom: $space-24;
  }

  h4 {
    margin-bottom: $space-16;

    @media (min-width: $media-lg) {
      margin-bottom: $space-24;
    }
  }
}
</style>

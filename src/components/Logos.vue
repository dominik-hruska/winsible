<template>
  <div class="container">
    <div class="wrapper">
      <div
        v-for="(item, index) in loadedImages"
        :key="index"
        class="item-container">
        <img :src="item.src" class="img" :alt="$t('common.altTexts.partnerLogo')" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const loadedImages = ref([]);

onMounted(async () => {
  const numberOfImages = 8;

  const imageSrcs = await Promise.all(
    [...Array(numberOfImages).keys()].map((index) =>
      import(`@/assets/img/logos/logo-${index}.png`).then(
        (module) => module.default
      )
    )
  );

  loadedImages.value = imageSrcs.map((src) => ({ src }));
});
</script>

<style lang="scss" scoped>
.wrapper {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: $space-16;

  @media (min-width: $media-lg) {
    gap: $space-32;
  }

  @media (min-width: $media-xxl) {
    column-gap: $space-64;
  }

  @media (min-width: $media-3xl) {
    column-gap: $space-96;
  }
}

.item-container {
  display: flex;
  justify-content: center;
  padding: $space-32;

  .img {
    height: fit-content;
  }
}
</style>

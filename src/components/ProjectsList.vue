<template>
  <div class="wrapper container">
    <div class="text-container">
      <h3>{{ $t("projects.title") }}</h3>
      <h3 class="color-beige">
        {{ $t("projects.description") }}
      </h3>
    </div>

    <div class="images-container">
      <div
        v-for="(item, index) in loadedImages"
        :key="index"
        class="container-image">
        <img :src="item.src" class="image" alt="" />
        <p class="title">{{ item.title }}</p>
        <p class="description">{{ item.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const imgsData = computed(() => [
  {
    title: t("projects.placeholderTitle"),
    description: t("projects.placeholderDescription"),
  },
  {
    title: t("projects.placeholderTitle"),
    description: t("projects.placeholderDescription"),
  },
  {
    title: t("projects.placeholderTitle"),
    description: t("projects.placeholderDescription"),
  },
  {
    title: t("projects.placeholderTitle"),
    description: t("projects.placeholderDescription"),
  },
  {
    title: t("projects.placeholderTitle"),
    description: t("projects.placeholderDescription"),
  },
]);

const loadedImages = ref([]);

onMounted(async () => {
  const imageSrcs = await Promise.all(
    imgsData.value.map((_, index) =>
      import(`@/assets/img/${index}.png`).then((module) => module.default)
    )
  );

  loadedImages.value = imgsData.value.map((item, index) => ({
    ...item,
    src: imageSrcs[index],
  }));
});
</script>

<style lang="scss" scoped>
.wrapper {
  padding: $space-64 0;

  @media (min-width: $media-lg) {
    padding: $space-96 0;
  }
}

.images-container {
  display: flex;
  flex-wrap: wrap;
  gap: $space-48;
}

.text-container {
  margin-bottom: $space-64;
}

.container-image {
  flex: 0 0 100%;

  @media (min-width: $media-md) {
    &:nth-child(1),
    &:nth-child(2) {
      flex: 0 0 calc(50% - (#{$space-48} / 2));
    }

    &:nth-child(n + 3) {
      flex: 0 0 calc(33.3333% - (#{$space-48} * 2 / 3));
    }
  }

  &:first-child .image {
    @media (min-width: $media-lg) {
      height: 210px;
    }

    @media (min-width: $media-xxl) {
      height: 270px;
    }
  }
}

.image {
  width: 100%;
  height: 210px;
  object-fit: cover;
  padding-bottom: $space-16;

  @media (min-width: $media-lg) {
    height: 310px;
  }

  @media (min-width: $media-xxl) {
    height: 420px;
  }
}

p {
  margin-bottom: 0;
}

.title {
  font-weight: $semibold-weight;
  padding-bottom: $space-4;
}
</style>

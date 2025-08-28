<template>
  <div class="container">
    <h5>{{ $t("philosophy.subtitle") }}</h5>
    <h2>
      {{ $t("philosophy.text1") }}
      <span class="color-orange">{{ $t("philosophy.execute") }}</span>
      {{ $t("philosophy.text2") }}
    </h2>
  </div>
</template>

<style lang="scss" scoped>
h5 {
  @media (min-width: $media-xl) {
    margin-bottom: $space-24;
  }
}

h2 {
  @media (min-width: $media-xl) {
    max-width: 60%;
  }
}
</style>

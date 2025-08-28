<template>
  <h2 class="container">
    {{ $t("quote.text1") }}
    <span class="color-orange">{{ $t("quote.highlight") }}</span> {{ $t("quote.text2") }}
  </h2>
</template>

<style lang="scss" scoped>
h2 {
  @media (min-width: $media-xl) {
    max-width: 80%;
  }
}
</style>

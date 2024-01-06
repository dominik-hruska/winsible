<template>
  <div class="container-teaser container">
    <div class="wrapper">
      <h1>
        {{ $t("nav.hi") }}.<br />
        We are <span class="color-beige">Winsible</span>
        <p>Push the limits of reality!</p>
      </h1>

      <AtomIcon name="star" class="icon color-orange" />
    </div>

    <div class="container-title">
      <AtomIcon name="star" class="icon-small color-orange" />
      <p class="color-beige">Winsible</p>
    </div>
  </div>
</template>

<script setup>
import AtomIcon from "./atoms/AtomIcon.vue";
</script>

<style lang="scss" scoped>
.container-teaser {
  padding: $space-64 0;
}

br {
  @media (min-width: $media-lg) {
    display: none;
  }
}

p {
  margin: 0;
}

.wrapper {
  display: flex;
  flex-direction: column;
  margin-bottom: $space-120;

  @media (min-width: $media-xl) {
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: $space-240;
  }
}

.icon {
  align-self: flex-end;
  margin-right: $space-48;
  width: $space-64;

  @media (min-width: $media-xl) {
    width: $space-160;
  }
}

.container-title {
  display: flex;
}

.icon-small {
  width: $space-16;
  margin-right: $space-8;
}
</style>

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
      <div class="icon-container color-orange">
        <AtomIcon
          v-for="(icon, index) in icons"
          :key="index"
          :name="icon.name"
          class="icon-small"
          :class="`icon-${index}`" />
      </div>

      <transition name="fade" mode="out-in">
        <p class="color-beige" :key="currentWord">{{ currentWord }}</p>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from "vue";
import AtomIcon from "./atoms/AtomIcon.vue";

const icons = [{ name: "star" }, { name: "star" }, { name: "star" }];

const words = [
  "Winsible",
  "Fast",
  "Gorgeous",
  "Innovative",
  "Dynamic",
  "Reliable",
];

const currentWord = ref(words[0]);
let wordIndex = 0;

function changeWord() {
  wordIndex = (wordIndex + 1) % words.length;
  currentWord.value = words[wordIndex];
}

let intervalId = null;
onMounted(() => {
  nextTick(() => {
    intervalId = setInterval(changeWord, 2000);
  });
});

onUnmounted(() => {
  clearInterval(intervalId);
});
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
    gap: $space-240;
    margin-bottom: $space-240;
  }
}

.icon {
  align-self: flex-end;
  margin-right: $space-48;
  width: $space-64;

  @media (min-width: $media-xl) {
    width: $space-160;
    align-self: flex-start;
    transform: translateY(-$space-96);
  }
}

.container-title {
  display: flex;
}

@keyframes floatAnimation {
  0%,
  100% {
    transform: translateY(-10px);
  }
  50% {
    transform: translateY(10px);
  }
}

.icon-container {
  position: relative;
  margin-right: $space-32;

  .icon-small {
    width: $space-16;
    position: absolute;
    animation: floatAnimation 3s ease-in-out infinite;
  }

  .icon-0 {
    animation-delay: 0s;
    z-index: 3;
  }

  .icon-1 {
    animation-delay: 0.3s;
    opacity: 0.6;
    z-index: 2;
  }

  .icon-2 {
    animation-delay: 0.6s;
    opacity: 0.2;
    z-index: 1;
  }
}

.fade-enter-active {
  transition: all 0.5s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
</style>

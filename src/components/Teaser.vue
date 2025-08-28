<template>
  <div class="container-teaser container">
    <div class="wrapper">
      <h1>
        {{ $t("nav.hi") }}.<br />
        {{ $t("teaser.weAre") }} <span class="color-beige">{{ $t("common.winsible") }}</span>
        <p>{{ $t("teaser.tagline") }}</p>
      </h1>

      <div class="star-orbit" aria-hidden="true">
        <AtomIcon name="star" class="star-core color-orange" />
        <AtomIcon
          v-for="i in 6"
          :key="i"
          name="star"
          class="spark"
          :style="sparkStyle(i)" />
      </div>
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
import { ref, onMounted, onUnmounted, nextTick, computed, watch } from "vue";
import { useI18n } from "vue-i18n";
import AtomIcon from "./atoms/AtomIcon.vue";

const icons = [{ name: "star" }, { name: "star" }, { name: "star" }];

const phases = [0, 40, 80, 120, 200, 300];
const radii = [0.32, 0.4, 0.46, 0.36, 0.43, 0.28];
const speeds = [12, 16, 10, 14, 18, 9];

function sparkStyle(i) {
  const idx = i - 1;
  return {
    "--phase": `${phases[idx]}deg`,
    "--r": radii[idx],
    "--t": `${speeds[idx]}s`,
    "--scale": idx % 2 ? 0.75 : 0.55,
    "--twinkle": `${1.8 + (idx % 3) * 0.3}s`,
  };
}

const { t, locale } = useI18n();

const words = computed(() => [
  t("teaser.rotatingWords.winsible"),
  t("teaser.rotatingWords.fast"),
  t("teaser.rotatingWords.gorgeous"),
  t("teaser.rotatingWords.innovative"),
  t("teaser.rotatingWords.dynamic"),
  t("teaser.rotatingWords.reliable"),
]);

let wordIndex = 0;
const currentWord = ref(words.value[0]);

function changeWord() {
  wordIndex = (wordIndex + 1) % words.value.length;
  currentWord.value = words.value[wordIndex];
}

// Reset word rotation when language changes
watch(locale, () => {
  wordIndex = 0;
  currentWord.value = words.value[0];
});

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

.star-orbit {
  --size: clamp(72px, 12vw, 280px);
  position: relative;
  width: var(--size);
  height: var(--size);
  pointer-events: none;
  isolation: isolate;
  margin-right: $space-48;
  align-self: flex-end;

  @media (min-width: $media-xl) {
    transform: translateY(-10rem);
  }
}

.star-core {
  position: absolute;
  inset: 0;
  margin: auto;
  width: calc(var(--size) * 0.6);
  filter: drop-shadow(0 0 10px rgba(255, 128, 0, 0.35));
  animation: corePulse 2.6s ease-in-out infinite;
}

.spark {
  position: absolute;
  top: 50%;
  left: 50%;
  width: calc(var(--size) * 0.09);
  opacity: 0.85;
  transform-origin: 0 0;
  filter: drop-shadow(0 0 6px rgba(255, 128, 0, 0.5));

  transform: rotate(var(--phase)) translateX(calc(var(--size) * var(--r)))
    scale(var(--scale)) translateY(-18%);

  animation: orbit var(--t) linear infinite,
    twinkle var(--twinkle) ease-in-out infinite;
}

@keyframes orbit {
  from {
    transform: rotate(var(--phase)) translateX(calc(var(--size) * var(--r)))
      scale(var(--scale)) translateY(-18%);
  }
  to {
    transform: rotate(calc(var(--phase) + 360deg))
      translateX(calc(var(--size) * var(--r))) scale(var(--scale))
      translateY(-18%);
  }
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 0.95;
  }
}

@keyframes corePulse {
  0%,
  100% {
    filter: drop-shadow(0 0 8px rgba(255, 128, 0, 0.35));
    transform: scale(1);
  }
  50% {
    filter: drop-shadow(0 0 18px rgba(255, 128, 0, 0.6));
    transform: scale(1.03);
  }
}
</style>

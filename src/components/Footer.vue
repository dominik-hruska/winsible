<template>
  <div class="bg-black">
    <div class="footer-container color-white container">
      <div>
        <p class="title">{{ $t("footer.navigation") }}</p>
        <div v-for="item in nav" :key="item.text" class="items">
          <a @click="handleClick(item.to)">{{ item.text }}</a>
        </div>
      </div>

      <div>
        <p class="title">{{ $t("footer.talkToUs") }}</p>
        <div v-for="item in social" :key="item.text" class="items">
          <a :href="item.value">{{ item.text }}</a>
        </div>
      </div>
    </div>

    <div class="resize color-white" ref="winsibleRef" aria-hidden="true">
      <div class="resize-inner">
        <span
          v-for="(letter, index) in winsibleLetters"
          :key="index"
          :style="{ animationDelay: `${index * 0.12}s` }"
          :class="['letter', { animated: isAnimated }]">
          {{ letter }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const props = defineProps({
  scrollToSection: Function,
});

const handleClick = (to) => {
  if (typeof props.scrollToSection === "function") props.scrollToSection(to);
};

const nav = computed(() => [
  { text: t("nav.about"), to: "about" },
  { text: t("nav.projects"), to: "projects" },
  { text: t("nav.contact"), to: "contact" },
]);

const social = ref([
  { text: "info@winsible.com", value: "mailto:info@winsible.com" },
  { text: t("footer.facebook"), value: "https://facebook.com" },
  { text: t("footer.linkedin"), value: "https://www.linkedin.com" },
  { text: t("footer.x"), value: "https://x.com" },
]);

const winsibleRef = ref(null);
const isAnimated = ref(false);
const winsibleLetters = "winsible".split("");

let observer;

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
        isAnimated.value = true;
        observer.disconnect();
      }
    },
    { threshold: [0, 0.4, 1] }
  );
  if (winsibleRef.value) observer.observe(winsibleRef.value);
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>

<style lang="scss" scoped>
.footer-container {
  display: flex;
  flex-direction: column;
  gap: $space-48;
  padding: $space-64 0;

  @media (min-width: $media-md) {
    flex-direction: row;
  }
  
  @media (min-width: $media-xl) {
    gap: $space-64;
    padding-bottom: $space-120;
  }
}

.title {
  font-weight: $semibold-weight;
  color: $color-beige;
}

.items {
  margin-bottom: $space-8;
}

.resize {
  width: 100%;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  background: $color-black;
  font-size: 24vw;
  white-space: nowrap;
  line-height: 1;
  text-align: center;
  font-weight: $medium-weight;
}

.resize-inner {
  --descender-fix: 0.15em;
  transform: translateY(var(--descender-fix));
  will-change: transform;

  display: flex;
  justify-content: space-between;
  width: 100%;                    
}

.letter {
  display: inline-block;
  opacity: 0;
  transform: translateY(-140%);
  backface-visibility: hidden;
  will-change: transform, opacity;
}

.animated.letter {
  animation: dropIn 1.25s cubic-bezier(0.22, 0.8, 0.2, 1) forwards;
}

@keyframes dropIn {
  0% {
    opacity: 0;
    transform: translateY(-140%);
    filter: blur(2px);
  }
  60% {
    opacity: 1;
    transform: translateY(-8%);
    filter: blur(0);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .resize {
    transform: none !important;

    .letter {
      opacity: 1 !important;
      transform: none !important;
      animation: none !important;
      filter: none !important;
    }
  }
}
</style>

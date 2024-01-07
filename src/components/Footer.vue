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

    <div class="resize color-white" ref="winsibleRef">
      <span
        v-for="(letter, index) in winsibleLetters"
        :key="index"
        :style="{ 'animation-delay': index * 0.1 + 's' }"
        :class="{ letter: true, animated: isAnimated }">
        {{ letter }}
      </span>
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
  props.scrollToSection(to);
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

const checkScrollPosition = () => {
  if (winsibleRef.value) {
    const footerRect = winsibleRef.value.getBoundingClientRect();
    const footerHalfVisible =
      footerRect.top + footerRect.height * 0.6 < window.innerHeight;
    const footerTopVisible = footerRect.top < window.innerHeight;

    if (footerHalfVisible && footerTopVisible) {
      isAnimated.value = true;
      window.removeEventListener("scroll", checkScrollPosition);
    }
  }
};

onMounted(() => {
  window.addEventListener("scroll", checkScrollPosition);
  checkScrollPosition();
});

onUnmounted(() => {
  window.removeEventListener("scroll", checkScrollPosition);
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
  font-size: 24vw;
  white-space: nowrap;
  overflow: hidden;
  line-height: 0.8;
  text-align: center;
  font-weight: $medium-weight;

  .letter {
    opacity: 0;
    transition: opacity 0.5s ease;
  }

  @for $i from 1 through 8 {
    .letter:nth-child(#{$i}) {
      animation-delay: $i * 0.2s;
    }
  }

  .animated {
    animation: fadeInUp 3s ease-in-out forwards;
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
}
</style>

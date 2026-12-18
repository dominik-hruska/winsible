<template>
  <section class="logos section" ref="root">
    <p class="logos__label container">{{ t("logos.title") }}</p>

    <div v-for="(row, ri) in rows" :key="ri" class="marquee" :class="`marquee--${ri}`">
      <div class="marquee__track" :ref="(el) => (tracks[ri] = el)">
        <div
          v-for="copy in 2"
          :key="copy"
          class="marquee__group"
          :aria-hidden="copy === 2 ? 'true' : undefined">
          <template v-for="rep in 2" :key="rep">
            <span
              v-for="(src, i) in row"
              :key="`${rep}-${i}`"
              class="marquee__item"
              :class="{ 'is-dup': rep === 2 }">
              <img
                :src="src"
                class="marquee__logo"
                :alt="copy === 1 && rep === 1 ? t('common.altTexts.partnerLogo') : ''" />
              <AtomIcon name="star" class="marquee__sep" aria-hidden="true" />
            </span>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import AtomIcon from "./atoms/AtomIcon.vue";
import { gsap, ScrollTrigger } from "@/motion/core";

const { t } = useI18n();

const files = import.meta.glob("../assets/img/logos/*.png", { eager: true, import: "default" });
const logos = Array.from({ length: 8 }, (_, i) => files[`../assets/img/logos/logo-${i}.png`]);
const rows = [logos, [...logos].reverse()];

const root = ref(null);
const tracks = ref([]);

let ctx;

onMounted(() => {
  if (!document.documentElement.classList.contains("has-flow")) return;

  ctx = gsap.context(() => {
    // Two endless rows running in opposite directions
    const loops = tracks.value.map((track, i) => {
      const leftwards = i % 2 === 0;
      const tween = gsap.fromTo(
        track,
        { xPercent: leftwards ? 0 : -50 },
        { xPercent: leftwards ? -50 : 0, duration: 42, ease: "none", repeat: -1 }
      );
      // leave room to run backwards when the page scrolls up
      tween.totalTime(tween.duration() * 200);
      return tween;
    });

    // Scrolling speeds them up; scrolling up flips their direction
    const boosts = [];
    ScrollTrigger.create({
      trigger: root.value,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 220, 7);
        loops.forEach((loop, i) => {
          boosts[i]?.kill();
          boosts[i] = gsap
            .timeline()
            .to(loop, { timeScale: self.direction * boost, duration: 0.2, ease: "power1.out" })
            .to(loop, { timeScale: self.direction, duration: 1.4, ease: "power2.out" });
        });
      },
    });
  }, root.value);
});

onBeforeUnmount(() => ctx?.revert());
</script>

<style lang="scss" scoped>
.logos {
  overflow: hidden;
}

.logos__label {
  margin-bottom: $space-48;
  color: var(--muted);
  font-weight: $semibold-weight;
}

.marquee {
  display: flex;
  overflow: hidden;

  & + & {
    margin-top: $space-32;
  }
}

.marquee__track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.marquee__group {
  display: flex;
  flex: none;
}

.marquee__item {
  display: flex;
  align-items: center;
  flex: none;
}

.marquee__logo {
  height: 30px;
  width: auto;
  margin: 0 clamp(2rem, 4vw, 4rem);

  @media (min-width: $media-xl) {
    height: 36px;
  }
}

.marquee__sep {
  width: 14px;
  height: 14px;
  color: var(--accent);
  flex: none;
}

// Without motion: a calm, centred list of the logos
html:not(.has-flow) {
  .marquee--1,
  .marquee__group[aria-hidden],
  .is-dup {
    display: none;
  }

  .marquee__track {
    width: auto;
    flex-wrap: wrap;
    justify-content: center;
  }

  .marquee__group {
    flex-wrap: wrap;
    justify-content: center;
    row-gap: $space-32;
  }
}
</style>

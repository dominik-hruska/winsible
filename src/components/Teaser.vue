<template>
  <section class="teaser" ref="root">
    <div class="teaser__inner container">
      <div class="teaser__top">
        <div class="star-orbit" aria-hidden="true">
          <div class="star-parallax" ref="parallax">
            <AtomIcon name="star" class="star-core" ref="starCore" />
            <div class="sparks">
              <div class="sparks__pop" ref="pop">
                <AtomIcon
                  v-for="i in 6"
                  :key="i"
                  name="star"
                  class="spark"
                  :style="sparkStyle(i)" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <h1 class="teaser__title" ref="title">
        <span class="line"
          ><AtomSplit :text="`${t('nav.hi')}.`" type="chars" />{{ " "
          }}<br class="br-mobile" /><AtomSplit
            :text="t('teaser.weAre')"
            type="chars" />{{ " "
          }}<span class="brand"><AtomSplit :text="t('common.winsible')" type="chars" /></span
        ></span>
        <span class="line"><AtomSplit :text="t('teaser.tagline')" type="chars" /></span>
      </h1>

      <div class="teaser__bottom">
        <div class="teaser__bottom-inner" ref="bottomInner">
          <div class="word">
            <div class="icon-container color-orange" aria-hidden="true">
              <AtomIcon
                v-for="(icon, index) in 3"
                :key="index"
                name="star"
                class="icon-small"
                :class="`icon-${index}`" />
            </div>
            <p class="word__text" ref="wordEl"></p>
          </div>

          <div class="scroll-cue" aria-hidden="true">
            <span class="scroll-cue__dot"></span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from "vue";
import { useI18n } from "vue-i18n";
import AtomIcon from "./atoms/AtomIcon.vue";
import AtomSplit from "./atoms/AtomSplit.vue";
import { gsap, motion, hasFinePointer } from "@/motion/core";

const { t } = useI18n();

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

const words = computed(() => [
  t("teaser.rotatingWords.winsible"),
  t("teaser.rotatingWords.fast"),
  t("teaser.rotatingWords.gorgeous"),
  t("teaser.rotatingWords.innovative"),
  t("teaser.rotatingWords.dynamic"),
  t("teaser.rotatingWords.reliable"),
]);

const root = ref(null);
const title = ref(null);
const parallax = ref(null);
const pop = ref(null);
const bottomInner = ref(null);
const wordEl = ref(null);
const starCore = ref(null);

let ctx;
let wordCall;
let onMove;
const stops = [];

onMounted(() => {
  const flow = document.documentElement.classList.contains("has-flow");

  // Rotating word – letters scramble into the next word
  let wi = 0;
  wordEl.value.textContent = words.value[0];
  const cycle = () => {
    wi = (wi + 1) % words.value.length;
    const text = words.value[wi];
    if (flow) {
      gsap.to(wordEl.value, {
        duration: 1.1,
        ease: "none",
        scrambleText: { text, chars: "lowerCase", speed: 0.5, revealDelay: 0.3 },
      });
    } else {
      wordEl.value.textContent = text;
    }
    wordCall = gsap.delayedCall(2.8, cycle);
  };
  wordCall = gsap.delayedCall(2.8, cycle);

  if (!flow) return;

  const starEl = starCore.value.$el;

  ctx = gsap.context(() => {
    const chars = title.value.querySelectorAll(".c");

    if (!motion.introPlayed) {
      gsap.set(chars, { yPercent: 118 });
      gsap.set(pop.value, { scale: 0.2, autoAlpha: 0 });
      gsap.set(bottomInner.value, { autoAlpha: 0, y: 24 });
    }
    if (!motion.starLanded) gsap.set(starEl, { autoAlpha: 0 });

    const playIntro = () => {
      if (motion.introPlayed) return;
      ctx.add(() => {
        gsap
          .timeline({ onComplete: () => (motion.introPlayed = true) })
          .to(chars, { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.02 }, 0)
          .to(pop.value, { scale: 1, autoAlpha: 1, duration: 1.4, ease: "expo.out" }, 0.75)
          .to(bottomInner.value, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out" }, 0.9);
      });
    };

    stops.push(watch(() => motion.ready, (ready) => ready && playIntro(), { immediate: true }));
    stops.push(
      watch(
        () => motion.starLanded,
        (landed) => landed && gsap.set(starEl, { autoAlpha: 1 }),
        { immediate: true }
      )
    );

    // The star leans towards the cursor, the headline drifts the other way
    if (hasFinePointer()) {
      const sx = gsap.quickTo(parallax.value, "x", { duration: 1.4, ease: "power3.out" });
      const sy = gsap.quickTo(parallax.value, "y", { duration: 1.4, ease: "power3.out" });
      const tx = gsap.quickTo(title.value, "x", { duration: 1.8, ease: "power3.out" });

      onMove = (e) => {
        if (window.scrollY > 30) {
          sx(0);
          sy(0);
          tx(0);
          return;
        }
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        sx(nx * 46);
        sy(ny * 46);
        tx(nx * -16);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
    }
  }, root.value);
});

onBeforeUnmount(() => {
  wordCall?.kill();
  if (wordEl.value) gsap.killTweensOf(wordEl.value);
  stops.forEach((stop) => stop());
  if (onMove) window.removeEventListener("pointermove", onMove);
  ctx?.revert();
});
</script>

<style lang="scss" scoped>
.teaser {
  position: relative;
  display: flex;
  min-height: 100vh;
  min-height: 100svh;
}

.teaser__inner {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: calc(#{$space-64} + 2vh);
  padding-bottom: $space-24;

  @media (min-width: $media-lg) {
    padding-top: calc(#{$space-64} + 4vh);
  }
}

.teaser__top {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  padding-bottom: $space-32;
}

.teaser__title {
  font-size: clamp(2.75rem, 7.3vw, 8.5rem);
  line-height: 1.02;
  letter-spacing: -0.045em;
  margin: 0 0 clamp(2.5rem, 8vh, 5.5rem);
  will-change: transform;
}

.line {
  display: block;
}

.brand {
  color: var(--muted);
}

.br-mobile {
  @media (min-width: $media-md) {
    display: none;
  }
}

// Star

.star-orbit {
  --size: clamp(120px, 17vw, 300px);
  position: relative;
  width: var(--size);
  height: var(--size);
  margin-right: clamp(0px, 5vw, 96px);
  pointer-events: none;
  isolation: isolate;
}

.star-parallax,
.sparks,
.sparks__pop {
  position: absolute;
  inset: 0;
}

.star-core {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 60%;
  height: 60%;
  color: $color-orange;
  filter: drop-shadow(0 0 10px rgba(255, 128, 0, 0.35));
  animation: corePulse 2.6s ease-in-out infinite;
}

.spark {
  position: absolute;
  top: 50%;
  left: 50%;
  width: calc(var(--size) * 0.09);
  color: var(--fg);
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

// Bottom line

.teaser__bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.word {
  display: flex;
  align-items: center;
}

.word__text {
  margin: 0;
  min-width: 12ch;
  color: var(--muted);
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
  width: $space-16;
  height: $space-16;
  margin-right: $space-32;

  .icon-small {
    width: $space-16;
    position: absolute;
    top: 0;
    left: 0;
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

.scroll-cue {
  position: relative;
  width: 1px;
  height: $space-48;
  overflow: hidden;
  background: var(--line);
}

.scroll-cue__dot {
  position: absolute;
  left: 0;
  top: 0;
  width: 1px;
  height: 40%;
  background: var(--fg);
  animation: cue 2.2s var(--ease-in-out) infinite;
}

@keyframes cue {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(260%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .spark,
  .star-core,
  .icon-small,
  .scroll-cue__dot {
    animation: none;
  }
}
</style>

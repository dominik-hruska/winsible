<template>
  <div class="loader" ref="root" aria-hidden="true">
    <svg class="loader__panel" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path ref="panel" :d="PANEL_FULL" />
    </svg>

    <div class="loader__meta" ref="meta">
      <span class="loader__brand">winsible</span>
      <span class="loader__count"><span ref="count">0</span>%</span>
    </div>

    <div class="loader__star" ref="star">
      <svg viewBox="-1 -1 2 2"><path :d="STAR_PATH" /></svg>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { gsap, motion, lockScroll, unlockScroll } from "@/motion/core";
import { STAR_PATH } from "@/motion/star";

const emit = defineEmits(["done"]);

// The panel lifts like a curtain: its bottom edge sags in the middle first
const PANEL_FULL = "M0 0 L100 0 L100 100 Q50 100 0 100 Z";
const PANEL_CURVE = "M0 0 L100 0 L100 38 Q50 78 0 38 Z";
const PANEL_GONE = "M0 0 L100 0 L100 0 Q50 0 0 0 Z";

const root = ref(null);
const panel = ref(null);
const meta = ref(null);
const count = ref(null);
const star = ref(null);

let tl;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

onMounted(async () => {
  document.getElementById("boot")?.remove();
  lockScroll();

  const progress = { v: 0 };

  tl = gsap
    .timeline()
    .fromTo(
      star.value,
      { scale: 0, rotation: -135 },
      { scale: 1, rotation: 0, duration: 1, ease: "back.out(1.7)" }
    )
    .to(
      progress,
      {
        v: 100,
        duration: 1.6,
        ease: "power2.inOut",
        onUpdate: () => (count.value.textContent = Math.round(progress.v)),
      },
      0.1
    )
    .to(star.value, { rotation: 180, duration: 1.6, ease: "power2.inOut" }, 0.1);

  // never shorter than the count, never longer than needed for the fonts
  await Promise.all([
    tl.then(),
    Promise.race([document.fonts?.ready ?? Promise.resolve(), wait(2500)]),
  ]);

  exit();
});

function exit() {
  // fly the star to where the hero star waits
  const target = document.querySelector(".teaser .star-parallax");
  const box = target?.getBoundingClientRect();
  const starBox = star.value.getBoundingClientRect();
  const size = starBox.width;
  const dx = box ? box.left + box.width / 2 - (starBox.left + size / 2) : 0;
  const dy = box ? box.top + box.height / 2 - (starBox.top + size / 2) : 0;
  const scale = box ? (box.width * 0.6) / size : 1;

  gsap
    .timeline({
      onComplete: () => {
        motion.starLanded = true;
        unlockScroll();
        emit("done");
      },
    })
    .to(meta.value, { autoAlpha: 0, y: -30, duration: 0.5, ease: "power2.in" }, 0)
    .to(panel.value, { attr: { d: PANEL_CURVE }, duration: 0.6, ease: "power3.in" }, 0.15)
    .to(panel.value, { attr: { d: PANEL_GONE }, duration: 0.6, ease: "power3.out" })
    .add(() => (motion.ready = true), 0.55)
    .to(
      star.value,
      { x: dx, y: dy, scale, rotation: 360, duration: 1.35, ease: "expo.inOut" },
      0.15
    );
}

onBeforeUnmount(() => {
  tl?.kill();
});
</script>

<style lang="scss" scoped>
.loader {
  position: fixed;
  inset: 0;
  z-index: 100;
  pointer-events: none;
}

.loader__panel {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: $color-black;
}

.loader__meta {
  position: absolute;
  left: $space-24;
  right: $space-24;
  bottom: $space-24;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  color: $color-white;
}

.loader__brand {
  font-size: 1.5rem;
  font-weight: $medium-weight;
  letter-spacing: -0.03em;
}

.loader__count {
  font-size: clamp(3rem, 9vw, 8rem);
  font-weight: $medium-weight;
  letter-spacing: -0.05em;
  line-height: 0.9;
  font-variant-numeric: tabular-nums;
}

.loader__star {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 96px;
  height: 96px;
  margin: -48px 0 0 -48px;
  color: $color-orange;
  filter: drop-shadow(0 0 18px rgba(255, 107, 0, 0.55));

  svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
  }
}
</style>

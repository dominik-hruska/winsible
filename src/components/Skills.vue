<template>
  <section class="skills" ref="root">
    <div class="skills-container container">
      <div class="titles" ref="titles">
        <p>{{ t("skills.title") }}</p>
        <p>{{ t("skills.location") }}</p>
      </div>

      <div class="rows" ref="rows" @mouseleave="hoverIndex = -1">
        <span class="marker" ref="marker" aria-hidden="true">
          <AtomIcon name="star" class="marker__star" />
        </span>

        <div
          v-for="(item, i) in items"
          :key="i"
          :ref="(el) => (itemEls[i] = el)"
          :class="['item-row', { active: i === shownIndex }]"
          @mouseenter="hoverIndex = i">
          <h3><AtomSplit :text="item.title" /></h3>
          <span class="item-line" aria-hidden="true"></span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick, watch } from "vue";
import { useI18n } from "vue-i18n";
import AtomIcon from "./atoms/AtomIcon.vue";
import AtomSplit from "./atoms/AtomSplit.vue";
import { gsap } from "@/motion/core";

const { t } = useI18n();

const items = computed(() => [
  { title: t("skills.services.communications") },
  { title: t("skills.services.crossSell") },
  { title: t("skills.services.customerExperience") },
  { title: t("skills.services.litigation") },
  { title: t("skills.services.investigation") },
  { title: t("skills.services.foundations") },
  { title: t("skills.services.andMore") },
]);

const root = ref(null);
const titles = ref(null);
const rows = ref(null);
const marker = ref(null);
const itemEls = ref([]);

const activeIndex = ref(0);
const hoverIndex = ref(-1);
const shownIndex = computed(() => (hoverIndex.value >= 0 ? hoverIndex.value : activeIndex.value));

// The row closest to the middle of the screen is the active one
let ticking = false;
function updateActive() {
  ticking = false;
  const centerY = window.innerHeight / 2;
  let best = activeIndex.value;
  let bestDist = Infinity;

  itemEls.value.forEach((el, i) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dist = Math.abs(r.top + r.height / 2 - centerY);
    if (dist < bestDist) {
      bestDist = dist;
      best = i;
    }
  });
  activeIndex.value = best;
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(updateActive);
}

// The orange star travels to the active service
let lastIndex = 0;
function moveMarker(index, immediate = false) {
  const row = itemEls.value[index];
  if (!row || !marker.value) return;
  const h3 = row.querySelector("h3");
  const rowsBox = rows.value.getBoundingClientRect();
  const box = h3.getBoundingClientRect();
  const y = box.top - rowsBox.top + box.height / 2;
  const turn = index >= lastIndex ? 90 : -90;
  lastIndex = index;

  gsap.to(marker.value, {
    y,
    rotation: immediate ? 0 : `+=${turn}`,
    duration: immediate ? 0 : 0.9,
    ease: "expo.out",
    overwrite: "auto",
  });
}

watch(shownIndex, (i) => moveMarker(i));

let revealTl = null;

// Called by the intro once the star portal has covered the screen
function reveal(show) {
  if (!revealTl) return;
  if (show) revealTl.timeScale(1).play();
  else revealTl.timeScale(2.4).reverse();
}

defineExpose({ reveal });

let ctx;

onMounted(async () => {
  await nextTick();
  gsap.set(marker.value, { yPercent: -50 });
  updateActive();
  moveMarker(activeIndex.value, true);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  if (!document.documentElement.classList.contains("has-flow")) return;

  ctx = gsap.context(() => {
    const words = rows.value.querySelectorAll(".wi");
    const lines = rows.value.querySelectorAll(".item-line");

    revealTl = gsap
      .timeline({ paused: true })
      .fromTo(
        titles.value.children,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 },
        0
      )
      .fromTo(
        lines,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.3, ease: "expo.inOut", stagger: 0.07 },
        0.05
      )
      .fromTo(
        words,
        { yPercent: 118 },
        { yPercent: 0, duration: 1.15, ease: "expo.out", stagger: 0.03 },
        0.12
      )
      .fromTo(
        marker.value,
        { scale: 0, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.9, ease: "back.out(2)" },
        0.45
      );
  }, root.value);
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  ctx?.revert();
});
</script>

<style lang="scss" scoped>
.skills {
  position: relative;
}

.skills-container {
  padding: $space-32 0 clamp(4rem, 10vh, 8rem);

  @media (min-width: $media-xl) {
    padding-top: $space-48;
  }
}

.titles {
  display: flex;
  flex-direction: column;
  margin-bottom: $space-24;

  @media (min-width: $media-lg) {
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: $space-32;
  }

  p {
    margin-bottom: 0;
  }
}

.rows {
  position: relative;
}

.marker {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  display: block;
  width: 0.5em;
  height: 0.5em;
  font-size: calc($space-24 + (40 / 704 * 100vw) - (40 / 704 * 320px));
  color: var(--accent);
  pointer-events: none;

  @media (min-width: $media-xl) {
    font-size: $space-48;
  }
}

.marker__star {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 12px rgba(255, 107, 0, 0.55));
}

.item-row {
  position: relative;
  margin-bottom: $space-16;
  padding-bottom: $space-16;

  @media (min-width: $media-lg) {
    margin-bottom: $space-24;
    padding-bottom: $space-24;
  }

  h3 {
    margin-bottom: 0;
    color: var(--muted);
    transition: color 0.45s var(--ease-out), transform 0.8s var(--ease-out);
  }

  &.active h3 {
    color: var(--fg);
    transform: translateX(0.8em);
  }
}

.item-line {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--line);
  transform-origin: 0 50%;
}

.item-row:last-child .item-line {
  display: none;
}
</style>

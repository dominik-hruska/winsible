<template>
  <div class="intro">
    <Teaser ref="teaser" data-theme="light" />
    <Skills ref="skills" data-theme="dark" data-theme-start="portal" data-section="about" />

    <Teleport to="body">
      <svg v-if="flow" ref="portalSvg" class="portal" aria-hidden="true">
        <path ref="rimEl" class="portal__rim" :d="STAR_PATH" />
        <path ref="fillEl" class="portal__fill" :d="STAR_PATH" />
      </svg>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import Teaser from "./Teaser.vue";
import Skills from "./Skills.vue";
import {
  gsap,
  ScrollTrigger,
  MQ,
  portal,
  clamp,
  lerp,
  smoothstep,
} from "@/motion/core";
import { applyTheme } from "@/motion/theme";
import { STAR_PATH, STAR_INNER } from "@/motion/star";

// Hero -> services: the orange star grows, turns into a navy star and
// swallows the screen; the services list is waiting on the other side.

const flow = document.documentElement.classList.contains("has-flow");

const teaser = ref(null);
const skills = ref(null);
const portalSvg = ref(null);
const rimEl = ref(null);
const fillEl = ref(null);

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let mm;

onMounted(() => {
  if (!flow) return;

  mm = gsap.matchMedia();
  mm.add(MQ.motion, () => {
    const hero = teaser.value.$el;
    const inner = hero.querySelector(".teaser__inner");
    const anchor = hero.querySelector(".star-parallax");
    const sparks = hero.querySelector(".sparks");
    const title = hero.querySelector(".teaser__title");
    const bottom = hero.querySelector(".teaser__bottom");
    const svg = portalSvg.value;
    const rim = rimEl.value;
    const fill = fillEl.value;

    let vw = 0;
    let vh = 0;
    let rEnd = 0;
    let covered = false;

    const measure = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      svg.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
      // a star this big hides every corner of the screen
      rEnd = (Math.hypot(vw, vh) / 2 / STAR_INNER) * 1.06;
    };

    const setCovered = (value) => {
      if (value === covered) return;
      covered = value;
      // swap the page mood while the star hides everything
      applyTheme(value ? "dark" : "light", { immediate: true });
      gsap.set(inner, { autoAlpha: value ? 0 : 1 });
      skills.value?.reveal(value);
    };

    const render = (p) => {
      if (p <= 0.0001 || p >= 0.9999) {
        svg.style.visibility = "hidden";
        setCovered(p >= 0.9999);
        return;
      }
      setCovered(false);
      svg.style.visibility = "visible";

      // live position of the hero star (it scrolls up and follows the cursor)
      const box = anchor.getBoundingClientRect();
      const sx = box.left + box.width / 2;
      const sy = box.top + box.height / 2;
      const r0 = box.width * 0.3;

      // drift to the middle of the screen while growing
      const k = smoothstep(0.05, 0.8, p);
      const cx = lerp(sx, vw / 2, k);
      const cy = lerp(sy, vh / 2, k);

      const fp = clamp((p - 0.12) / 0.88);
      const fillR = rEnd * Math.pow(fp, 2.2);
      const rimR = Math.max(
        r0 * (1 + 2.4 * easeOutCubic(clamp(p / 0.4))),
        fillR * 1.16 + r0 * 0.9
      );
      const rot = 180 * easeInOutCubic(p);

      rim.setAttribute("transform", `translate(${cx} ${cy}) rotate(${rot}) scale(${rimR})`);
      fill.setAttribute(
        "transform",
        `translate(${cx} ${cy}) rotate(${rot}) scale(${Math.max(fillR, 0.001)})`
      );
    };

    measure();

    const tl = gsap
      .timeline({ defaults: { ease: "none" } })
      .to(sparks, { scale: 2.8, autoAlpha: 0, duration: 0.35, ease: "power2.in" }, 0)
      .to(title, { yPercent: 22, duration: 1 }, 0)
      .to(bottom, { autoAlpha: 0, y: -30, duration: 0.25 }, 0)
      .set({}, {}, 1);

    portal.trigger = ScrollTrigger.create({
      trigger: hero,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * 0.85)}`,
      animation: tl,
      scrub: true,
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => {
        measure();
        render(self.progress);
      },
    });

    render(portal.trigger.progress);

    return () => {
      portal.trigger = null;
      svg.style.visibility = "hidden";
    };
  });
});

onBeforeUnmount(() => {
  mm?.revert();
});
</script>

<style lang="scss">
.portal {
  position: fixed;
  inset: 0;
  z-index: 40;
  width: 100%;
  height: 100%;
  pointer-events: none;
  visibility: hidden;
  overflow: visible;
}

.portal__rim {
  fill: $color-orange;
}

.portal__fill {
  fill: $color-black;
}
</style>

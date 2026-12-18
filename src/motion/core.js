import { reactive } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

export { gsap, ScrollTrigger };

export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 992px)",
  finePointer: "(hover: hover) and (pointer: fine)",
};

export const prefersReduced = () => window.matchMedia(MQ.reduce).matches;
export const hasFinePointer = () => window.matchMedia(MQ.finePointer).matches;

// Shared, reactive motion state.
// ready       – the preloader has lifted (or was skipped), the hero may animate in
// introPlayed – the hero intro ran once; components remounted later (language switch) skip it
// starLanded  – the preloader star reached the hero star, which can now show
export const motion = reactive({
  ready: false,
  introPlayed: false,
  starLanded: false,
});

// The star portal (hero -> services) registers its ScrollTrigger here so the
// theme zones can start exactly where the portal finishes.
export const portal = { trigger: null };

let lenis = null;

export function initSmoothScroll() {
  if (lenis || prefersReduced()) return lenis;

  lenis = new Lenis({
    lerp: 0.09,
    smoothWheel: true,
    anchors: false,
    autoRaf: false,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis && lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  if (import.meta.env.DEV) window.__lenis = lenis;

  return lenis;
}

export const getLenis = () => lenis;

export function lockScroll() {
  lenis?.stop();
  document.documentElement.classList.add("is-locked");
}

export function unlockScroll() {
  lenis?.start();
  document.documentElement.classList.remove("is-locked");
}

const easeInOutExpo = (t) =>
  t === 0
    ? 0
    : t === 1
    ? 1
    : t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;

export function scrollToTarget(target, { offset = 0, duration = 1.8, immediate = false } = {}) {
  if (lenis) {
    lenis.scrollTo(target, {
      offset,
      duration,
      immediate,
      force: true,
      easing: easeInOutExpo,
    });
    return;
  }

  const top =
    typeof target === "number"
      ? target
      : target.getBoundingClientRect().top + window.scrollY + offset;

  window.scrollTo({
    top,
    behavior: immediate || prefersReduced() ? "auto" : "smooth",
  });
}

// Nav targets carry data-section="about|projects|contact"
export function scrollToSection(name) {
  const el = document.querySelector(`[data-section="${name}"]`);
  if (el) scrollToTarget(el, { duration: 2 });
}

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

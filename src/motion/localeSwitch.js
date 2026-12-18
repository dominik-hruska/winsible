import { nextTick } from "vue";
import { ScrollTrigger, getLenis, prefersReduced } from "./core";
import { starPolygon, starHole, STAR_INNER } from "./star";
import { syncTheme } from "./theme";

function restoreScroll(y) {
  const lenis = getLenis();
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(y, { immediate: true, force: true });
  } else {
    window.scrollTo(0, y);
  }
}

// Switches the language inside a View Transition: the new language grows out
// of the click as a spinning winsible star with an orange rim (the old page
// gets a slightly bigger star-shaped hole, the gap shows the orange group
// background). Falls back to an instant switch.
export async function switchLocale(locale, lang, origin) {
  if (locale.value === lang) return;

  const y = window.scrollY;

  const update = async () => {
    locale.value = lang;
    await nextTick();
    restoreScroll(y);
    ScrollTrigger.refresh();
    restoreScroll(y);
    // the jump back to y fired the zones on the way – settle on the right
    // mood before the new page is shown
    syncTheme();
  };

  if (!document.startViewTransition || prefersReduced()) {
    await update();
    return;
  }

  const w = window.innerWidth;
  const h = window.innerHeight;
  const x = origin?.x ?? w - 48;
  const oy = origin?.y ?? 40;
  const radius =
    Math.hypot(Math.max(x, w - x), Math.max(oy, h - oy)) / STAR_INNER;

  const transition = document.startViewTransition(update);

  try {
    await transition.ready;
  } catch {
    return;
  }

  const steps = [0, 0.15, 0.35, 0.55, 0.75, 1];
  const timing = { duration: 1150, easing: "cubic-bezier(0.7, 0, 0.25, 1)" };
  const root = document.documentElement;

  root.animate(
    steps.map((k) => ({ clipPath: starPolygon(x, oy, radius * k, k * 90) })),
    { ...timing, pseudoElement: "::view-transition-new(root)" }
  );
  root.animate(
    steps.map((k) => ({ clipPath: starHole(w, h, x, oy, radius * k * 1.1, k * 90) })),
    { ...timing, pseudoElement: "::view-transition-old(root)" }
  );
}

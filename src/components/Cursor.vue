<template>
  <div class="cursor" aria-hidden="true">
    <div class="cursor__dot" ref="dot"></div>
    <div class="cursor__label" ref="label"><span ref="labelText"></span></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { gsap } from "@/motion/core";

// A blend-mode dot that inverts whatever it passes over, swells on links
// and turns into a "View" bubble over projects.

const dot = ref(null);
const label = ref(null);
const labelText = ref(null);

let state = "default";
let visible = false;
const listeners = [];

const on = (target, type, fn, opts) => {
  target.addEventListener(type, fn, opts);
  listeners.push(() => target.removeEventListener(type, fn, opts));
};

onMounted(() => {
  document.documentElement.classList.add("has-cursor");

  gsap.set([dot.value, label.value], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
  gsap.set(label.value, { scale: 0 });

  const dotX = gsap.quickTo(dot.value, "x", { duration: 0.18, ease: "power3.out" });
  const dotY = gsap.quickTo(dot.value, "y", { duration: 0.18, ease: "power3.out" });
  const labelX = gsap.quickTo(label.value, "x", { duration: 0.5, ease: "power3.out" });
  const labelY = gsap.quickTo(label.value, "y", { duration: 0.5, ease: "power3.out" });

  const setState = (next, text) => {
    if (next === state) return;
    state = next;

    if (next === "view") {
      labelText.value.textContent = text || "";
      gsap.to(label.value, { scale: 1, duration: 0.6, ease: "expo.out", overwrite: "auto" });
      gsap.to(dot.value, { scale: 0, duration: 0.3, ease: "power3.out", overwrite: "auto" });
    } else {
      gsap.to(label.value, { scale: 0, duration: 0.4, ease: "power3.out", overwrite: "auto" });
      gsap.to(dot.value, {
        scale: next === "link" ? 4.2 : 1,
        duration: 0.5,
        ease: "expo.out",
        overwrite: "auto",
      });
    }
  };

  on(window, "pointermove", (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    if (!visible) {
      visible = true;
      gsap.set([dot.value, label.value], { x: e.clientX, y: e.clientY });
      gsap.to([dot.value, label.value], { autoAlpha: 1, duration: 0.3 });
    }
    dotX(e.clientX);
    dotY(e.clientY);
    labelX(e.clientX);
    labelY(e.clientY);
  }, { passive: true });

  on(document, "pointerover", (e) => {
    const view = e.target.closest?.("[data-cursor='view']");
    if (view) return setState("view", view.dataset.cursorLabel);
    const link = e.target.closest?.("a, button, [role='button'], .custom-dropdown, .is-mobile h6, .item-row");
    setState(link ? "link" : "default");
  });

  on(document.documentElement, "pointerleave", () => {
    visible = false;
    gsap.to([dot.value, label.value], { autoAlpha: 0, duration: 0.3 });
  });

  on(window, "pointerdown", () => gsap.to(dot.value, { scale: state === "link" ? 3.4 : 0.7, duration: 0.2 }));
  on(window, "pointerup", () =>
    gsap.to(dot.value, { scale: state === "link" ? 4.2 : state === "view" ? 0 : 1, duration: 0.4, ease: "expo.out" })
  );
});

onBeforeUnmount(() => {
  listeners.forEach((off) => off());
  document.documentElement.classList.remove("has-cursor");
});
</script>

<style lang="scss" scoped>
// no stacking context here, so the dot can blend with the page below
.cursor {
  pointer-events: none;
}

.cursor__dot,
.cursor__label {
  pointer-events: none;
}

.cursor__dot {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 200;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: $color-white;
  mix-blend-mode: difference;
  will-change: transform;
}

.cursor__label {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 199;
  display: grid;
  place-items: center;
  width: 104px;
  height: 104px;
  border-radius: 50%;
  background: $color-orange;
  color: $color-black;
  font-weight: $semibold-weight;
  font-size: 0.95rem;
  will-change: transform;
}
</style>

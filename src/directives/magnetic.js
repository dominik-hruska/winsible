import { gsap, hasFinePointer, prefersReduced } from "@/motion/core";

// v-magnetic="0.3": the element leans towards the cursor and eases back
// when the cursor leaves.
export const vMagnetic = {
  mounted(el, binding) {
    if (!hasFinePointer() || prefersReduced()) return;

    const strength = typeof binding.value === "number" ? binding.value : 0.3;
    const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });

    const move = (e) => {
      // centre of the element without the magnetic offset itself
      const r = el.getBoundingClientRect();
      const x = Number(gsap.getProperty(el, "x")) || 0;
      const y = Number(gsap.getProperty(el, "y")) || 0;
      const cx = r.left - x + r.width / 2;
      const cy = r.top - y + r.height / 2;
      xTo((e.clientX - cx) * strength);
      yTo((e.clientY - cy) * strength);
    };

    const leave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el._magnetic = { move, leave };
  },

  unmounted(el) {
    const m = el._magnetic;
    if (!m) return;
    el.removeEventListener("pointermove", m.move);
    el.removeEventListener("pointerleave", m.leave);
    gsap.killTweensOf(el);
    delete el._magnetic;
  },
};
